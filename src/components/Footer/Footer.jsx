import React from "react";
import { Container, IconButton, Stack, Typography } from "@mui/material";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import LanguageIcon from '@mui/icons-material/Language';
import "./Footer.css"; // فایل CSS جدا برای افکت‌ها

const Footer = () => {
  return (
    <footer className="footer">
      <Container maxWidth="lg" className="footer-container">
        <Typography variant="body2" className="footer-text">
          © 2025 Mohammadreza Chaghomi. All rights reserved.
        </Typography>
        <Stack direction="row" spacing={2} className="footer-icons">
          <IconButton
            component="a"
            href="https://github.com/MohamadRezaChaghomi"
            target="_blank"
            className="icon-btn"
          >
            <GitHubIcon />
          </IconButton>
          <IconButton
            component="a"
            href="https://linkedin.com/in/username"
            target="_blank"
            className="icon-btn"
          >
            <LinkedInIcon />
          </IconButton>
          <IconButton
            component="a"
            href="https://yourwebsite.com"
            target="_blank"
            className="icon-btn"
          >
            <LanguageIcon />
          </IconButton>
        </Stack>
      </Container>
    </footer>
  );
};

export default Footer;
