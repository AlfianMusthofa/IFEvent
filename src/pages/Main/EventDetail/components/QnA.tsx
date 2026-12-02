import { useState } from "react";
import { Plus } from "lucide-react";

export type QnAItem = {
  id: string;
  question: string;
  answer: string;
};

const defaultItems: QnAItem[] = [
  {
    id: "certificate",
    question: "Do I receive a certificate?",
    answer:
      "Participants who complete the event will receive an e-certificate.",
  },
  {
    id: "recording",
    question: "Is a recording of the event available??",
    answer:
      "If a recording is available, information and an access link will be sent to participants after the event.",
  },
  {
    id: "attendance",
    question: "How do I participate in the event?",
    answer:
      "Attendance information or a link to join the event will be sent once registration is successful.",
  },
  {
    id: "refund",
    question: "Can the ticket be refunded?",
    answer: "The refund policy follows the terms set by the event organizer.",
  },
];

type QnAProps = {
  items?: QnAItem[];
};

const QnA = ({ items = defaultItems }: QnAProps) => {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((currentId) => (currentId === id ? null : id));
  };

  return (
    <section className="rounded-xl mt-3 border border-yellow-primer bg-white p-4 shadow-md sm:p-5">
      <div className="mb-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-yellow-secondary">
          Need to know
        </p>
        <h2 className="mt-1 text-lg font-semibold tracking-wide text-gray-900">
          Questions &amp; Answers
        </h2>
      </div>

      <div className="divide-y divide-gray-100">
        {items.map((item) => {
          const isOpen = openId === item.id;
          const answerId = `qna-answer-${item.id}`;

          return (
            <div key={item.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => toggleItem(item.id)}
                className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-medium text-gray-900 transition-colors hover:text-gray-600"
              >
                <span>{item.question}</span>
                <Plus
                  size={18}
                  className={`shrink-0 text-gray-500 transition-transform duration-200 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                />
              </button>

              <div
                id={answerId}
                className={`grid transition-[grid-template-rows] duration-200 ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="pb-4 pr-8 text-sm leading-6 text-gray-600">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default QnA;
