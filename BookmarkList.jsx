import React from "react";
import { Row, Col } from "react-bootstrap";
import BookmarkCard from "./BookmarkCard";

const BookmarkList = () => {
  const bookmarks = [
    { title: "React Docs", url: "https://react.dev", description: "Learn React step by step." },
    { title: "MDN Web Docs", url: "https://developer.mozilla.org", description: "Best web documentation." },
    { title: "Bootstrap", url: "https://getbootstrap.com", description: "Frontend framework for UI." },
    { title: "ChatGPT", url: "https://chat.openai.com", description: "AI-powered assistant." }
  ];

  return (
    <Row>
      {bookmarks.map((bm, index) => (
        <Col key={index} sm={12} md={6} lg={4}>
          <BookmarkCard {...bm} />
        </Col>
      ))}
    </Row>
  );
};

export default BookmarkList;
