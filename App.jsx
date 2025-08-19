import React from "react";
import { Routes, Route } from "react-router-dom";
import BookmarkPage from "./pages/BookmarkPage";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<BookmarkPage />} />
    </Routes>
  );
};

export default App;
