import React from "react";
import {
  IoLogoFacebook,
  IoLogoLinkedin,
  IoLogoPinterest,
  IoLogoTwitter,
} from "react-icons/io5";

interface ShareProps {
  title?: string;
  description?: string;
  slug?: string;
  className?: string;
}

const Share: React.FC<ShareProps> = ({ className = "" }) => {
  return (
    <ul className={className}>
      <li className="inline-block">
        <a aria-label="facebook share button" href="#!" rel="noreferrer noopener">
          <IoLogoFacebook />
        </a>
      </li>
      <li className="inline-block">
        <a aria-label="twitter share button" href="#!" rel="noreferrer noopener">
          <IoLogoTwitter />
        </a>
      </li>
      <li className="inline-block">
        <a aria-label="linkedin share button" href="#!" rel="noreferrer noopener">
          <IoLogoLinkedin />
        </a>
      </li>
      <li className="inline-block">
        <a
          aria-label="pinterest share button"
          href="#!"
          rel="noreferrer noopener"
        >
          <IoLogoPinterest />
        </a>
      </li>
    </ul>
  );
};

export default Share;
