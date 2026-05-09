export const handleAction = (
  cmd,
  { navigate, toggleTheme, copyToClipboard },
) => {
  if (!cmd) return;

  switch (cmd.action) {
    case "nav":
      navigate(cmd.path);
      break;
    case "theme":
      toggleTheme();
      break;
    case "copy":
      copyToClipboard(window.location.href);
      alert("URL Copied!");
      break;
    default:
      console.warn(`No handler for action: ${cmd.action}`);
  }
};
