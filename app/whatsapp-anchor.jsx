"use client";

function setNavigationTarget(event) {
  const { userAgent, maxTouchPoints } = navigator;
  const mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(userAgent)
    || (/Macintosh/.test(userAgent) && maxTouchPoints > 1);
  event.currentTarget.target = mobile ? "_self" : "_blank";
}

export default function WhatsAppAnchor({ children, ...props }) {
  return (
    <a {...props} target="_blank" rel="noopener" onClick={setNavigationTarget}>
      {children}
    </a>
  );
}
