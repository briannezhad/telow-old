import { Avatar } from '@chakra-ui/react';
import React, { FC } from 'react';
import { BiLogoPhp } from 'react-icons/bi';
import {
  TbBrandJavascript,
  TbBrandPython,
  TbBrandHtml5,
  TbFileUnknown,
} from 'react-icons/tb';

interface LanguageIconsProps {
  iconSize?: string;
  language?: string;
}

const LanguageIcons: FC<LanguageIconsProps> = ({ iconSize, language }) => {
  const languageIcon = (lan?: string, tIconSize?: string) => {
    switch (lan) {
      case 'PHP':
        return (
          <Avatar
            size={tIconSize}
            key={lan}
            icon={<BiLogoPhp />}
            backgroundColor="#474A8A"
          />
        );
      case 'JS':
        return (
          <Avatar
            size={tIconSize}
            key={lan}
            icon={<TbBrandJavascript />}
            backgroundColor="#F0DB4F"
            color="#323330"
          />
        );
      case 'PYTHON':
        return (
          <Avatar
            size={tIconSize}
            key={lan}
            icon={<TbBrandPython />}
            backgroundColor="#4B8BBE"
            color="#FFE873"
          />
        );
      case 'HTML':
        return (
          <Avatar
            size={tIconSize}
            key={lan}
            icon={<TbBrandHtml5 />}
            backgroundColor="#E34C26"
            color="#fff"
          />
        );
      default:
        return <Avatar size={tIconSize} key={lan} icon={<TbFileUnknown />} />;
    }
  };

  return <>{languageIcon(language, iconSize)}</>;
};

export default LanguageIcons;

export const LanguageColor = (language: string) => {
  switch (language) {
    case 'PHP':
      return '#474A8A';
    case 'JS':
      return '#F0DB4F';
    case 'PYTHON':
      return '#4B8BBE';
    case 'HTML':
      return '#E34C26';
    default:
      return '#CCC';
  }
};
