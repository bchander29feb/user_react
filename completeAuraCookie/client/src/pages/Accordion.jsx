import React, { useState } from "react";

const Accordion = () => {
  const accordionData = [
    { id: 1, title: "section title 1", description: "section description " },
    { id: 2, title: "section title 2", description: "section description " },
    { id: 3, title: "section title 31", description: "section description " },
    { id: 4, title: "section title 4", description: "section description " },
    { id: 5, title: "section title 5", description: "section description " },
  ];

  const [isActive, setIsActive] = useState(false);

  const handleClose = (id) => {
    setIsActive((prev) => (prev === id ? false : id));
  };

  return (
    <div className="mx-auto max-w-2xl space-y-3 p-6">
      {accordionData?.map((userData) => {
        return (
          <div
            key={userData.id}
            className="overflow-hidden rounded-lg border border-gray-200 shadow-sm"
          >
            <div className="flex items-center justify-between bg-gray-50 p-4">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  {userData.title}
                </h2>

                {isActive === userData.id && (
                  <p className="mt-2 text-gray-600">{userData.description}</p>
                )}
              </div>

              <div>
                <button
                  onClick={() => handleClose(userData.id)}
                  className="rounded-md bg-blue-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-600"
                >
                  {isActive === userData.id ? "Close" : "Open"}
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
