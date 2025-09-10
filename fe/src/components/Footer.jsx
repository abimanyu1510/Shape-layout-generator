import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} Shape Layout Generator. All rights reserved.</span>
    </footer>
  );
}