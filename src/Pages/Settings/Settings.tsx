import React, { FC } from 'react';
import Header from '../../Shared/Header/Header';


interface SettingsProps {}

const Settings: FC<SettingsProps> = () => {

  return (
    <div>
      <Header title='Settings | Telow' />
      Settings
    </div>
  )
};

export default Settings;
