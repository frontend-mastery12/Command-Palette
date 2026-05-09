export const filterCommands = (commands, query) => {
  const s = query.toLowerCase().trim();
  if (!s) return commands;

  return commands.filter(cmd => 
    cmd.label.toLowerCase().includes(s) || 
    cmd.keywords.some(k => k.toLowerCase().includes(s))
  );
};