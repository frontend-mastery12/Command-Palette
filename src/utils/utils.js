export const saveRecentCommand = (command) => {
  const recent = JSON.parse(localStorage.getItem('recent_commands') || '[]');

  const filtered = recent.filter(c => c.id !== command.id);
  const updated = [command, ...filtered].slice(0, 5);
  
  localStorage.setItem('recent_commands', JSON.stringify(updated));
};

export const getRecentCommands = () => {
  return JSON.parse(localStorage.getItem('recent_commands') || '[]');
};