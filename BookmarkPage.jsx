import React from "react";
import Header from "../components/Header";
import BookmarkList from "../components/BookmarkList";
import { Container } from "react-bootstrap";

const BookmarkPage = () => {
  return (
    <>
      <Header />
      <Container className="mt-4">
        <h2 className="mb-4 text-center">📑 My Bookmarks</h2>
        <BookmarkList />
      </Container>
    </>
  );
};

export default BookmarkPage;
