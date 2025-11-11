"use client";

import { useState } from "react";
import {
  FaUserFriends,
  FaPhone,
  FaPlus,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

export default function EmergencyContacts() {
  const [contacts, setContacts] = useState([
    {
      id: "1",
      name: "Sarah Johnson",
      phone: "+1-555-0101",
      relationship: "Spouse",
      isPrimary: true,
    },
    {
      id: "2",
      name: "Mike Chen",
      phone: "+1-555-0102",
      relationship: "Friend",
      isPrimary: false,
    },
    {
      id: "3",
      name: "Emergency Services",
      phone: "911",
      relationship: "Emergency",
      isPrimary: false,
    },
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newContact, setNewContact] = useState({
    name: "",
    phone: "",
    relationship: "",
  });

  const addContact = () => {
    if (newContact.name && newContact.phone) {
      const contact = {
        id: Date.now().toString(),
        ...newContact,
        isPrimary: false,
      };
      setContacts([...contacts, contact]);
      setNewContact({ name: "", phone: "", relationship: "" });
      setShowAddForm(false);
    }
  };

  const removeContact = (id) => {
    setContacts(contacts.filter((contact) => contact.id !== id));
  };

  const setAsPrimary = (id) => {
    setContacts(
      contacts.map((contact) => ({
        ...contact,
        isPrimary: contact.id === id,
      }))
    );
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900 flex items-center space-x-2">
          <FaUserFriends className="w-5 h-5 text-blue-600" />
          <span>Emergency Contacts</span>
        </h3>
        <button
          onClick={() => setShowAddForm(true)}
          className="btn-primary flex items-center space-x-2 text-sm"
        >
          <FaPlus className="w-4 h-4" />
          <span>Add Contact</span>
        </button>
      </div>

      {/* Add Contact Form */}
      {showAddForm && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
          <h4 className="font-medium text-blue-900 mb-3">
            Add Emergency Contact
          </h4>
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Full Name"
              value={newContact.name}
              onChange={(e) =>
                setNewContact({ ...newContact, name: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              value={newContact.phone}
              onChange={(e) =>
                setNewContact({ ...newContact, phone: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="Relationship"
              value={newContact.relationship}
              onChange={(e) =>
                setNewContact({ ...newContact, relationship: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="flex space-x-2">
              <button
                onClick={addContact}
                className="btn-primary flex-1 text-sm"
              >
                Save Contact
              </button>
              <button
                onClick={() => setShowAddForm(false)}
                className="btn-outline flex-1 text-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Contacts List */}
      <div className="space-y-3">
        {contacts.map((contact) => (
          <div
            key={contact.id}
            className={`flex items-center justify-between p-3 border rounded-lg ${
              contact.isPrimary
                ? "border-blue-300 bg-blue-50"
                : "border-gray-200"
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <FaUserFriends className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-gray-900">
                    {contact.name}
                  </span>
                  {contact.isPrimary && (
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                      Primary
                    </span>
                  )}
                </div>
                <div className="text-sm text-gray-600">
                  {contact.relationship}
                </div>
                <a
                  href={`tel:${contact.phone}`}
                  className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 text-sm"
                >
                  <FaPhone className="w-3 h-3" />
                  <span>{contact.phone}</span>
                </a>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              {!contact.isPrimary && (
                <button
                  onClick={() => setAsPrimary(contact.id)}
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  Set Primary
                </button>
              )}
              <button
                onClick={() => removeContact(contact.id)}
                className="text-red-600 hover:text-red-700"
              >
                <FaTrash className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}

        {contacts.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <FaUserFriends className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p>No emergency contacts added</p>
            <p className="text-sm">
              Add contacts to be notified in case of emergency
            </p>
          </div>
        )}
      </div>

      {/* Safety Notice */}
      <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
        <p className="text-sm text-green-800">
          <strong>Important:</strong> Emergency contacts will be automatically
          notified when you activate SOS. Ensure your contacts are up to date.
        </p>
      </div>
    </div>
  );
}
