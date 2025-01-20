import { Route, Routes } from "react-router-dom";
import Layout from "./Layout";
import Forms from "./pages/Forms";
import Cards from "./pages/Cards";
import Chat from "./pages/Chat";
import TreeView from "./pages/TreeView";
import Stats from "./pages/Stats";
import Table from "./pages/Table";
import ChatBotDemo from "./pages/ChatBotDemo";
import TabsDemo from "./pages/TabsDemo";
import DragAndDrop from "./pages/DragAndDrop";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route path="/" element={<Stats />} />
        <Route path="/forms" element={<Forms />} />
        <Route path="/cards" element={<Cards />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/tree-view" element={<TreeView />} />
        <Route path="/table" element={<Table />} />
        <Route path="/chat-bot" element={<ChatBotDemo />} />
        <Route path="/drag-drop" element={<DragAndDrop />} />
        <Route path="/others" element={<TabsDemo />} />
        <Route path="/*" element={<></>} />
      </Route>
    </Routes>
  );
}

export default App;
