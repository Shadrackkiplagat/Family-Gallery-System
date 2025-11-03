import React, { useState, useEffect, useRef } from "react";
import { FaUserCircle, FaBell, FaHeart } from "react-icons/fa";

const UserDashboard = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [activeSection, setActiveSection] = useState("allPhotos");
  const [photos, setPhotos] = useState([]);
  const [favourites, setFavourites] = useState([]);
  const [notifications, setNotifications] = useState([]);

  const dropdownRef = useRef(null);
  const notifRef = useRef(null);

  // 🟢 Fetch all photos from the database on mount
  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        const response = await fetch("http://localhost/FamilyGallery/Backend/fetch_photos.php");
        const data = await response.json();
        if (data.status === "success") {
          setPhotos(
            data.photos.map((photo) => ({
              id: photo.id,
              name: photo.name,
              url: `http://localhost/FamilyGallery/Backend/${photo.image_url}`,
              liked: photo.liked === "1" || photo.liked === 1,
              uploadedAt: photo.uploaded_at,
            }))
          );
        }
      } catch (error) {
        console.error("Error fetching photos:", error);
      }
    };

    fetchPhotos();
  }, []);

  // 🟢 Upload photos to the backend
  const handleUpload = async (event) => {
    const files = Array.from(event.target.files);
    if (files.length === 0) return;

    const formData = new FormData();
    files.forEach((file) => formData.append("images[]", file));

    try {
      const response = await fetch("http://localhost/FamilyGallery/Backend/upload_photo.php", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.status === "success") {
        // Merge new uploaded photos into state
        const newPhotos = data.photos.map((photo) => ({
          id: photo.id,
          name: photo.name,
          url: `http://localhost/FamilyGallery/Backend/${photo.image_url}`,
          liked: false,
          uploadedAt: photo.uploaded_at,
        }));

        setPhotos((prev) => [...newPhotos, ...prev]);

        // Create notifications for each uploaded photo
        const uploadNotifs = newPhotos.map((photo) => ({
          id: Math.random(),
          message: `Photo "${photo.name}" uploaded successfully.`,
          time: new Date().toLocaleTimeString(),
        }));

        setNotifications((prev) => [...uploadNotifs, ...prev]);
      } else {
        alert("Upload failed. Please check your backend setup.");
      }
    } catch (error) {
      console.error("Error uploading photos:", error);
    }
  };

  // 🟢 Like/unlike a photo and sync with DB
  const toggleLike = async (photoId) => {
    const photo = photos.find((p) => p.id === photoId);
    const newLikedStatus = !photo.liked;

    try {
      await fetch("http://localhost/FamilyGallery/Backend/liked_photos.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: photoId, liked: newLikedStatus ? 1 : 0 }),
      });

      setPhotos((prevPhotos) =>
        prevPhotos.map((p) =>
          p.id === photoId ? { ...p, liked: newLikedStatus } : p
        )
      );
    } catch (error) {
      console.error("Error updating like:", error);
    }
  };

  // 🟢 Update favourites automatically
  useEffect(() => {
    setFavourites(photos.filter((photo) => photo.liked));
  }, [photos]);

  // 🟢 Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="bg-gray-300 min-h-screen flex">
      {/* Sidebar */}
      <div className="w-1/6 bg-gray-200 h-screen fixed top-0 left-0 shadow-md">
        <h1 className="text-2xl font-bold mt-6 ml-6">User Dashboard</h1>
        <ul>
          {["allPhotos", "albums", "favourites", "years", "settings"].map(
            (section, index) => (
              <div
                key={section}
                onClick={() => setActiveSection(section)}
                className={`w-3/4 rounded-md h-10 ml-6 cursor-pointer ${
                  activeSection === section
                    ? "bg-blue-500 text-white"
                    : "bg-gray-100 hover:bg-blue-500 hover:text-white"
                } ${index === 0 ? "mt-16" : "mt-4"}`}
              >
                <li className="ml-6 text-lg pt-1 font-medium capitalize">
                  {section.replace(/([A-Z])/g, " $1")}
                </li>
              </div>
            )
          )}
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 ml-[16.6%]">
        {/* Top Navbar */}
        <div className="w-full h-32 bg-gray-200  shadow-md flex items-center justify-between px-6 ">
          <h1 className="text-xl font-semibold text-gray-800">
            Hello Shadrack
          </h1>

          <div className="flex items-center space-x-6">
            {/* Upload Button */}
            <label className="w-40 h-10 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 cursor-pointer flex items-center justify-center">
              + Upload Photos
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleUpload}
                className="hidden"
              />
            </label>

            {/* Search */}
            <input
              type="text"
              placeholder="Search photos..."
              className="p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Notifications */}
            <div className="relative" ref={notifRef}>
              <FaBell
                size={22}
                className="cursor-pointer hover:text-yellow-400"
                onClick={() => setShowNotifications(!showNotifications)}
              />
              {notifications.length > 0 && (
                <span className="absolute -top-1 -right-2 bg-red-500 text-xs px-1.5 py-0.5 rounded-full text-white">
                  {notifications.length}
                </span>
              )}

              {/* Notification Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg z-50 max-h-64 overflow-y-auto">
                  <h2 className="text-gray-700 font-semibold text-sm p-2 border-b">
                    Notifications
                  </h2>
                  {notifications.length === 0 ? (
                    <p className="p-3 text-gray-500 text-sm">
                      No new notifications.
                    </p>
                  ) : (
                    notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className="p-3 text-sm text-gray-700 border-b hover:bg-gray-100"
                      >
                        <p>{notif.message}</p>
                        <span className="text-xs text-gray-500">
                          {notif.time}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* User Profile Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <div
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center space-x-2 cursor-pointer hover:opacity-80"
              >
                <FaUserCircle size={26} />
                <span className="font-semibold">Shadrack</span>
              </div>
              {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white text-gray-800 rounded-lg shadow-lg z-50">
                  <ul className="py-2">
                    <li className="px-4 py-2 hover:bg-blue-500 hover:text-white cursor-pointer">
                      View Profile
                    </li>
                    <li className="px-4 py-2 hover:bg-blue-500 hover:text-white cursor-pointer">
                      Change Password
                    </li>
                    <li className="px-4 py-2 hover:bg-red-500 hover:text-white cursor-pointer text-red-500">
                      Logout
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Display Section */}
        <div className="mt-8">
          {activeSection === "allPhotos" && (
            <div className="grid grid-cols-4 gap-4">
              {photos.length === 0 ? (
                <p className="text-gray-600">No photos found.</p>
              ) : (
                photos.map((photo) => (
                  <div key={photo.id} className="relative group">
                    <img
                      src={photo.url}
                      alt={photo.name}
                      className="w-full h-48 object-cover rounded-md shadow-md"
                    />
                    <FaHeart
                      size={24}
                      className={`absolute top-2 right-2 cursor-pointer ${
                        photo.liked
                          ? "text-red-500"
                          : "text-gray-300 group-hover:text-red-400"
                      }`}
                      onClick={() => toggleLike(photo.id)}
                    />
                  </div>
                ))
              )}
            </div>
          )}

          {activeSection === "favourites" && (
            <div className="grid grid-cols-4 gap-4">
              {favourites.length === 0 ? (
                <p className="text-gray-600">No favourites yet.</p>
              ) : (
                favourites.map((photo) => (
                  <div key={photo.id}>
                    <img
                      src={photo.url}
                      alt={photo.name}
                      className="w-full h-48 object-cover rounded-md shadow-md"
                    />
                  </div>
                ))
              )}
            </div>
          )}

          {activeSection === "albums" && (
            <p className="text-gray-600 text-lg">Albums section coming soon...</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
