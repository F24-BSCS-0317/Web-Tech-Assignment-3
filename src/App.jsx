import { ChevronRight } from "lucide-react";
import Sidebar from "./components/Sidebar.jsx";
import Contacts from "./pages/Contacts.jsx";
import Records from "./components/Records.jsx";
import { Todo, Chat, Authentication, Widgets } from "./pages/Pages.jsx";
import useStored from "./hooks/useStored.js";

const table = (name, fields, seed) => <Records key={name} name={name} fields={fields} seed={seed} />;

const pages = {
  Ecommerce: table("Ecommerce", ["Product", "Price", "Stock"], [["Headphones", "$40", "12"], ["Keyboard", "$25", "7"]]),
  Chat: <Chat />,
  Email: table("Email", ["To", "Subject", "Message"], [["team@example.com", "Kickoff", "Meeting at 10"]]),
  Calendar: table("Calendar", ["Date", "Event"], [["2027-01-06", "Project review"]]),
  Todo: <Todo />,
  Social: table("Social", ["Author", "Post"], [["Anna", "Hello everyone!"]]),
  Contacts: <Contacts />,
  Invoices: table("Invoices", ["Client", "Amount", "Status"], [["Peter Smith", "$120", "Paid"], ["William Cook", "$80", "Due"]]),
  Pages: table("Pages", ["Title", "Content"], [["About", "About our company"]]),
  Authentication: <Authentication />,
  Widgets: <Widgets />,
};

export default function App() {
  const [active, setActive] = useStored("page", "Contacts");
  return (
    <div className="layout">
      <Sidebar active={active} onSelect={setActive} />
      <main>
        <header>
          <h1>{active}</h1>
          <div className="crumbs">Apps <ChevronRight size={14} /> <span>{active}</span></div>
        </header>
        {pages[active]}
      </main>
    </div>
  );
}
