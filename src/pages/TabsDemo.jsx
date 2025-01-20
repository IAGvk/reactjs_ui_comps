import { useState } from "react";
import TabBar from "@/components/TabBar";
import Card from "@/components/Card";
import Modal from "@/components/Modal";
import Accordion from "@/components/Accordion";
import Chip from "@/components/Chip";
import SelectionTab from "@/components/SelectionTab";

const tabsData = [
  { tabName: "tab1", tabTitle: "Tab 1" },
  { tabName: "longwordtab2", tabTitle: "Long word Tab 2" },
  { tabName: "tab3", tabTitle: "Tb 3" },
  { tabName: "tab4", tabTitle: "Tab 4" },
];
const TabsDemo = () => {
  const [activeTabName, setActiveTabName] = useState("tab1");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selection, setSelection] = useState(false)
  return (
    <div className="grid grid-cols-3 gap-5">
      <Card
        title="Tabs"
        bodyClass="px-2 py-4"
        headerClass="bg-primary text-secondary font-bold"
      >
        <TabBar
          tabsData={tabsData}
          activeTabName={activeTabName}
          onTabClick={(t) => setActiveTabName(t)}
        />
      </Card>
      <Card
        title="Modal"
        bodyClass="p-4"
        headerClass="bg-primary text-secondary font-bold"
      >
        <button
          className="px-4 py-2 bg-primary hover:bg-dark text-white "
          onClick={() => setIsModalOpen(true)}
        >
          Open
        </button>

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          className="bg-white rounded-md max-w-[800px]"
        >
          <div className="p-6">
            <h2 className="font-bold"> This is some sample modal </h2>
            <p>
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magnam
              laboriosam vero, iusto at eos totam! Fugit, vitae ipsum! Officia
              quod deserunt minus reprehenderit consequatur possimus at
              praesentium aliquam, nobis asperiores! Ipsam dicta modi magni
              earum officiis quibusdam quidem placeat officia nam vel ducimus
              tempora laudantium facere eaque ut, voluptatem incidunt?
            </p>
          </div>
        </Modal>
      </Card>
      <Card
        title="Chips"
        bodyClass="p-4 flex gap-2"
        headerClass="bg-primary text-secondary font-bold"
        wrapperClass="col-span-2 "
      >
        <div className="flex items-start gap-3">
          <Chip text="Hello" addCloseBtn className="bg-primary text-secondary hover:bg-opacity-95" />
          <Chip text="Lorem ipsum dolor sit" textClass="text-sm" />
          <SelectionTab active={selection} onClick={()=>setSelection(!selection)} text="Lorem ipsum" />
            
        </div>
      </Card>
      <Card
        wrapperClass="col-span-2 border border-slate-200"
        title="Accordion"
        headerClass="border-b border-slate-300 text-primary font-bold text-lg"
      >
        <Accordion />
      </Card>
    </div>
  );
};

export default TabsDemo;
