import { Header } from '@widgets/header';
import React, { useEffect, useState } from 'react';
import { Outlet } from 'react-router';
export const AppLayout: React.FC = () => {
  const [isMobileOpen, setIsMobileOpen] = useState<boolean>(false);

  return (
    <div className="flex h-screen w-full">
      <div className="flex h-full max-w-[768px] flex-1 flex-col bg-black px-10 pt-10 text-white">
        <Header />
        <main className="z-1 mt-12 flex w-full flex-1 flex-col overflow-y-hidden">
          <Outlet />
        </main>
        <div className="absolute top-[664px] left-[0px] z-0 h-[702px] w-[768px]">
          <div className="absolute top-[0px] left-[196px] h-[702px] w-[375px] rounded-[158px] border-1 bg-[#ab93f4] opacity-64 blur-[350px]"></div>
          <div className="absolute top-[0px] left-[196px] h-[702px] w-[375px] rounded-[158px] border-1 bg-[#ab93f4] opacity-64 blur-[350px]"></div>
          <div className="absolute top-[-250px] left-[196px] h-[702px] w-[375px] rounded-[158px] border-1 bg-[#ab93f4] opacity-64 blur-[350px]"></div>
          <div className="absolute top-[-250px] left-[196px] h-[702px] w-[375px] rounded-[158px] border-1 bg-[#ab93f4] opacity-64 blur-[350px]"></div>
        </div>
      </div>
    </div>
  );
};
