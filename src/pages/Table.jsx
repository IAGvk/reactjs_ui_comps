import React from "react";
import Table from "@/components/Table";
import Card from "@/components/Card";
import TextInput from "@/components/TextInput";

const TableTitle = () => {
  return (
    <div className="flex items-center justify-between">
      <span>Table</span>
      <TextInput className="text-sm font-normal" placeholder="Search..." />
    </div>
  );
};
function TableDemo() {
  return (
    <Card
      title={<TableTitle />}
      headerClass="text-xl font-bold text-primary border-b border-dark"
    >
      <Table />
    </Card>
  );
}

export default TableDemo;
