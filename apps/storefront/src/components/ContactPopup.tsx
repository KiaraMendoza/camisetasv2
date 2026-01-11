"use client";

import { useState } from "react";
import { X, Phone } from "lucide-react";

export default function ContactPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const phoneNumber = "+1 (555) 123-4567"; // Replace with actual phone number

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-primary text-primary-foreground p-4 rounded-full shadow-lg hover:opacity-90 transition-opacity z-40"
        aria-label="Contact seller"
      >
        <Phone className="h-6 w-6" />
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-background rounded-lg shadow-xl max-w-md w-full p-6 relative">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="text-center">
              <div className="mb-4">
                <Phone className="h-12 w-12 mx-auto text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Contact Us</h2>
              <p className="text-muted-foreground mb-6">
                Call us to place your order or for any questions
              </p>

              <a
                href={`tel:${phoneNumber.replace(/\D/g, "")}`}
                className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-md font-semibold hover:opacity-90 transition-opacity text-lg"
              >
                {phoneNumber}
              </a>

              <p className="text-sm text-muted-foreground mt-6">
                Available Monday - Friday, 9am - 6pm
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
