import React from "react";
import { Card, Button } from "react-bootstrap";

const BookmarkCard = ({ title, url, description }) => {
  return (
    <Card className="mb-3 shadow-sm bookmark-card">
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text>{description}</Card.Text>
        <Button
          variant="primary"
          href={url}
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit
        </Button>
      </Card.Body>
    </Card>
  );
};

export default BookmarkCard;
