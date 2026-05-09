import React, { useState, useEffect, useMemo } from "react";
import { COMMANDS } from "../features/commands";
import { createPortal } from "react-dom";
import { useHotkeys } from "../hooks/useHotkeys";
import { useCommandPalette } from "../hooks/useCommandPalette";
import { filterCommands } from "../features/search";
import { useNavigate } from "react-router-dom";
import { saveRecentCommand, getRecentCommands } from "../utils/utils";
import { handleAction } from "../features/actions";
import { CiSearch } from "react-icons/ci";
import { RiArrowUpDownFill } from "react-icons/ri";
import { AiOutlineEnter } from "react-icons/ai";
import { TfiReload } from "react-icons/tfi";
import { PiGreaterThanLight } from "react-icons/pi";

const CommandPalette = () => {
  const navigate = useNavigate();
  const { isOpen, query, setQuery, toggle, close } = useCommandPalette();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [recents, setRecents] = useState([]);

  useHotkeys(toggle);

  useEffect(() => {
    if (isOpen) setRecents(getRecentCommands());
  }, [isOpen]);

  const allCommands = useMemo(() => {
    if (!query && recents.length > 0) {
      return [...recents.map((r) => ({ ...r, group: "Recent" })), ...COMMANDS];
    }
    return COMMANDS;
  }, [query, recents]);

  const filteredResults = useMemo(
    () => filterCommands(allCommands, query),
    [allCommands, query],
  );

  useEffect(() => setSelectedIndex(0), [query]);

  const onExecute = (cmd) => {
    handleAction(cmd, {
      navigate,
      toggleTheme: () => document.body.classList.toggle("dark"),
      copyToClipboard: (text) => navigator.clipboard.writeText(text),
    });

    saveRecentCommand(cmd);
    close();
  };

  const handleKeyDown = (e) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % filteredResults.length);
        break;
      case "ArrowUp":
        e.preventDefault();
        setSelectedIndex(
          (prev) =>
            (prev - 1 + filteredResults.length) % filteredResults.length,
        );
        break;
      case "Enter":
        onExecute(filteredResults[selectedIndex]);
        break;
      case "Escape":
        close();
        break;
      default:
        break;
    }
  };

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-9999 flex items-start justify-center pt-[15vh] sm:pt-[20vh] p-4">
      <div
        className="fixed inset-0 backdrop-blur-[3px] transition-opacity"
        onClick={close}
      />

      <div className="relative w-full max-w-xl overflow-hidden rounded-xl bg-[#212121] shadow-2xl ring-1 ring-[#5d5d5d] flex flex-col">
        <div className="flex items-center border-b border-[#3e3e3e] px-4 py-4.5 gap-3">
          <CiSearch className="text-[#e4e4e4] text-xl" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="search for anything, documents, actions, contacts..."
            className="flex-1 bg-transparent border-none outline-none text-[#d3d3d3] tracking-wide placeholder:text-[#b1b1b1] text-base"
          />
          <div className="hidden sm:flex items-center gap-1">
            <kbd className="px-2.5 py-0.5 bg-[#404040] border border-[#616161] rounded-sm shadow-sm text-[12px] font-sans tracking-wider font-semibold text-[#efefef]">
              ESC
            </kbd>
          </div>
        </div>

        <span className="pl-3 mt-5 text-[13px] font-semibold tracking-wider text-[#777777]">
          ACTIONS
        </span>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {filteredResults.length > 0 ? (
            filteredResults.map((cmd, i) => (
              <div
                key={`${cmd.id}-${i}`}
                onClick={() => onExecute(cmd)}
                className={`
                  group flex items-center  justify-between px-2 mt-3 mx-1 py-2.5 rounded-lg cursor-pointer transition-colors
                  ${i === selectedIndex ? "bg-[#393939e0] text-white shadow-2xl ring-1 ring-[#4a4a4a]" : "hover:bg-[#383838c4] text-[#d0d0d0]"}
                `}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`
    text-[10px] uppercase tracking-wider font-bold
    ${
      i === selectedIndex
        ? "bg-[#404040] border border-[#616161] w-8 h-8 py-1.5 px-1.5 flex items-center justify-center shadow-sm rounded"
        : "bg-[#4040408d] border border-[#616161] w-8 h-8 py-1.5 px-1.5 flex items-center justify-center shadow-sm rounded"
    }
  `}
                  >
                    {cmd.group === "Recent" ? (
                      <span className="text-[8px] text-[#a5a5a5]">REC</span>
                    ) : typeof cmd.group === "function" ? (
                      <cmd.group className="text-xl text-[#a5a5a5]" />
                    ) : (
                      <span className="text-[8px] text-[#a5a5a5]">
                        {cmd.group?.slice(0, 3)}
                      </span>
                    )}
                  </span>
                  <span className="text-sm font-medium tracking-wider">
                    {cmd.label}
                  </span>
                </div>

                {i === selectedIndex && (
                  <span className="animate-pulse bg-[#404040] px-2 py-1 border border-[#616161] rounded-sm shadow-sm text-[12px] font-sans tracking-wider font-semibold text-[#efefef]">
                    Enter ↵
                  </span>
                )}
              </div>
            ))
          ) : (
            <div className="py-12">
              <div>
              <p className="text-lg text-slate-400 text-center">
                No results for{" "}
                <span className="font-semibold text-[#e3e3e3]">"{query}"</span>
              </p>
              </div>
              <div className="mt-6 py-5 px-2">
                <h2 className="text-lg font-semibold text-white">Try searching for:</h2>
                <div className="bg-[#393939e0] border-[0.3px] mt-4 border-[#676767] rounded-md py-2">
                  <div className="flex items-center justify-between pb-2.5 px-3">
                    <p className="text-sm tracking-wide">Getting started</p>
                    <PiGreaterThanLight />
                  </div>
                  <div className="flex items-center justify-between px-3 py-2 border-[0.3px] border-[#676767b1]">
                    <p className="text-sm tracking-wide">Courses</p>
                    <PiGreaterThanLight />
                  </div>
                  <div className="flex items-center justify-between px-3 py-2">
                    <p className="text-sm tracking-wide">Setting & More</p>
                    <PiGreaterThanLight />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="px-4 py-5 border-t mt-4 border-[#3e3e3e] flex justify-end gap-6 items-center">
          <div className="flex items-center gap-1">
            <RiArrowUpDownFill className="bg-[#494949] text-white h-6 w-6 p-1 rounded-sm"/>
            <span className="text-sm text-[#777777]">Navigate</span>
          </div>
          <div className="flex items-center gap-2">
            <AiOutlineEnter className="bg-[#494949] text-white h-6 w-6 p-1 rounded-sm" />
            <span className="text-sm text-[#777777]">enter command</span>
          </div>
          <div className="flex items-center gap-2">
            <TfiReload className="bg-[#494949] text-white h-6 w-6 p-1 rounded-sm" />
            <span className="text-sm text-[#777777]">Reload Command</span>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default CommandPalette;
