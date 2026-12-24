import { ShoppingBag, MessageCircle, Mail, Calendar, Ticket, Smile, CircleUser, Receipt, Copy, Lock, Gift, ChevronDown } from "lucide-react";

const groups = [
  { title: "Apps", items: [["Ecommerce", ShoppingBag, true], ["Chat", MessageCircle], ["Email", Mail], ["Calendar", Calendar, true], ["Todo", Ticket], ["Social", Smile], ["Contacts", CircleUser], ["Invoices", Receipt, true]] },
  { title: "Custom", items: [["Pages", Copy, true], ["Authentication", Lock, true], ["Widgets", Gift]] },
];

export default function Sidebar({ active, onSelect }) {
  return (
    <nav className="sidebar">
      {groups.map((group) => (
        <div key={group.title}>
          <p className="group">{group.title}</p>
          {group.items.map(([label, Icon, expandable]) => (
            <button key={label} className={label === active ? "item active" : "item"} onClick={() => onSelect(label)}>
              <Icon size={18} />
              <span>{label}</span>
              {expandable && <ChevronDown size={14} className="chevron" />}
            </button>
          ))}
        </div>
      ))}
    </nav>
  );
}
