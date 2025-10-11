import { useState, useEffect } from 'react';

interface Command {
  text: string;
  delay?: number;
}

export const useTypingEffect = (commands: Command[], typingSpeed = 60) => {
  const [displayedText, setDisplayedText] = useState('');
  const [currentCommandIndex, setCurrentCommandIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (commands.length === 0) return;

    const currentCommand = commands[currentCommandIndex];
    
    if (!isDeleting && currentCharIndex < currentCommand.text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(currentCommand.text.slice(0, currentCharIndex + 1));
        setCurrentCharIndex(prev => prev + 1);
      }, typingSpeed);
      return () => clearTimeout(timeout);
    } else if (!isDeleting && currentCharIndex === currentCommand.text.length) {
      const timeout = setTimeout(() => {
        setIsDeleting(true);
      }, currentCommand.delay || 2000);
      return () => clearTimeout(timeout);
    } else if (isDeleting && currentCharIndex > 0) {
      const timeout = setTimeout(() => {
        setDisplayedText(currentCommand.text.slice(0, currentCharIndex - 1));
        setCurrentCharIndex(prev => prev - 1);
      }, typingSpeed / 2);
      return () => clearTimeout(timeout);
    } else if (isDeleting && currentCharIndex === 0) {
      setIsDeleting(false);
      setCurrentCommandIndex((prev) => (prev + 1) % commands.length);
    }
  }, [currentCharIndex, currentCommandIndex, isDeleting, commands, typingSpeed]);

  return displayedText;
};
