"use client";
import { useEffect, useState } from "react";
import { FiCalendar, FiCheck } from "react-icons/fi";
import MobileBottomSheet from "./MobileBottomSheet";

const DELIVERY_TYPES = [
  {
    id: "standard",
    label: "Standard Delivery",
  },
  {
    id: "midnight",
    label: "Midnight Delivery",
  },
];

function getLocalDateId(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function createDeliveryDates() {
  const today = new Date();
  return Array.from({ length: 3 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() + index);
    const month = new Intl.DateTimeFormat("en-GB", {
      month: "short",
    }).format(date);
    const weekday = new Intl.DateTimeFormat("en-GB", {
      weekday: "long",
    }).format(date);
    const shortWeekday = new Intl.DateTimeFormat("en-GB", {
      weekday: "short",
    }).format(date);

    return {
      id: getLocalDateId(date),
      index,
      day: date.getDate(),
      month,
      weekday,
      shortWeekday,
      label: `${date.getDate()} ${month}`,
      summary: `${shortWeekday} ${date.getDate()} ${month}`,
    };
  });
}

function getDeliveryScheduleForDate(dateIndex) {
  if (dateIndex === 0) {
    return {
      standard: [
        {
          id: "afternoon-evening",
          title: "Afternoon / Evening",
          icon: "☀️",

          slots: [
            {
              id: "today-2pm-7pm",
              label: "2 pm - 7 pm",
              price: 25,
            },
            {
              id: "today-7pm-11pm",
              label: "7 pm - 11 pm",
              price: 25,
            },
          ],
        },

        {
          id: "night",
          title: "Night",
          icon: "🌙",

          slots: [
            {
              id: "today-10pm-2am",
              label: "10 pm - 2 am",
              price: 25,
            },
          ],
        },
      ],

      midnight: [
        {
          id: "midnight",
          title: "Night",
          icon: "🌙",

          slots: [
            {
              id: "today-11pm-12am",
              label: "11 pm - 12 am",
              price: 30,
            },
          ],
        },
      ],
    };
  }

  if (dateIndex === 1) {
    return {
      standard: [
        {
          id: "morning",
          title: "Morning",
          icon: "🌤️",

          slots: [
            {
              id: "tomorrow-9am-1pm",
              label: "9 am - 1 pm",
              price: 20,
            },
            {
              id: "tomorrow-11am-3pm",
              label: "11 am - 3 pm",
              price: 20,
            },
          ],
        },

        {
          id: "afternoon-evening",
          title: "Afternoon / Evening",
          icon: "☀️",

          slots: [
            {
              id: "tomorrow-2pm-6pm",
              label: "2 pm - 6 pm",
              price: 25,
            },
            {
              id: "tomorrow-6pm-10pm",
              label: "6 pm - 10 pm",
              price: 25,
            },
          ],
        },
      ],

      midnight: [
        {
          id: "midnight",
          title: "Night",
          icon: "🌙",

          slots: [
            {
              id: "tomorrow-11pm-1am",
              label: "11 pm - 1 am",
              price: 35,
            },
          ],
        },
      ],
    };
  }

  return {
    standard: [
      {
        id: "morning",
        title: "Morning",
        icon: "🌤️",

        slots: [
          {
            id: "day3-8am-12pm",
            label: "8 am - 12 pm",
            price: 20,
          },
        ],
      },

      {
        id: "afternoon-evening",
        title: "Afternoon / Evening",
        icon: "☀️",

        slots: [
          {
            id: "day3-1pm-5pm",
            label: "1 pm - 5 pm",
            price: 25,
          },
          {
            id: "day3-5pm-9pm",
            label: "5 pm - 9 pm",
            price: 25,
          },
        ],
      },

      {
        id: "night",
        title: "Night",
        icon: "🌙",

        slots: [
          {
            id: "day3-9pm-12am",
            label: "9 pm - 12 am",
            price: 30,
          },
        ],
      },
    ],

    midnight: [
      {
        id: "midnight",
        title: "Night",
        icon: "🌙",

        slots: [
          {
            id: "day3-12am-2am",
            label: "12 am - 2 am",
            price: 35,
          },
        ],
      },
    ],
  };
}

function findSlot(dateIndex, deliveryType, slotId) {
  if (!slotId) {
    return null;
  }

  return (
    (getDeliveryScheduleForDate(dateIndex)[deliveryType] || [])
      .flatMap((group) => group.slots)
      .find((slot) => slot.id === slotId) || null
  );
}

export default function DeliveryPreferenceSheet({
  open,
  onClose,
  value,
  onConfirm,
  currency = "SAR",
}) {
  const [deliveryDates, setDeliveryDates] = useState([]);
  const [selectedDateId, setSelectedDateId] = useState("");
  const [selectionsByDate, setSelectionsByDate] = useState({});

  useEffect(() => {
    if (!open) {
      return;
    }

    const dates = createDeliveryDates();
    setDeliveryDates(dates);
    const savedDate = dates.find((date) => date.id === value?.dateId);
    const initialDate = savedDate || dates[0];
    setSelectedDateId(initialDate?.id || "");

    if (value?.dateId && value?.slotId) {
      setSelectionsByDate({
        [value.dateId]: {
          deliveryType: value.deliveryType || "standard",
          slotId: value.slotId,
        },
      });
    } else {
      setSelectionsByDate({});
    }
  }, [open, value]);

  const selectedDate =
    deliveryDates.find((date) => date.id === selectedDateId) || null;

  const currentSelection = selectedDateId
    ? selectionsByDate[selectedDateId] || null
    : null;

  const visibleDeliveryType = currentSelection?.deliveryType || "standard";

  const deliveryGroups = selectedDate
    ? getDeliveryScheduleForDate(selectedDate.index)[visibleDeliveryType] || []
    : [];

  const handleDeliveryTypeChange = (deliveryTypeId) => {
    if (!selectedDateId) {
      return;
    }

    setSelectionsByDate((current) => ({
      ...current,
      [selectedDateId]: { deliveryType: deliveryTypeId, slotId: null },
    }));
  };

  const handleSlotSelect = (slotId) => {
    if (!selectedDateId) {
      return;
    }

    setSelectionsByDate((current) => ({
      ...current,
      [selectedDateId]: {
        deliveryType:
          current[selectedDateId]?.deliveryType || visibleDeliveryType,
        slotId,
      },
    }));
  };

  const selectedSlot = selectedDate
    ? findSlot(
        selectedDate.index,
        visibleDeliveryType,
        currentSelection?.slotId,
      )
    : null;

  const canConfirm = Boolean(
    selectedDate && currentSelection?.deliveryType && selectedSlot,
  );

  const handleConfirm = () => {
    if (!canConfirm || !selectedDate || !selectedSlot) {
      return;
    }

    const deliveryType = DELIVERY_TYPES.find(
      (item) => item.id === currentSelection.deliveryType,
    );

    const preference = {
      deliveryType: deliveryType.id,
      deliveryTypeLabel: deliveryType.label,
      dateId: selectedDate.id,
      dateLabel: selectedDate.label,
      weekday: selectedDate.weekday,
      dateSummary: selectedDate.summary,
      slotId: selectedSlot.id,
      slotLabel: selectedSlot.label,
      price: Number(selectedSlot.price || 0),
    };

    onConfirm?.(preference);
    onClose?.();
  };

  return (
    <MobileBottomSheet
      open={open}
      onClose={onClose}
      title="Select delivery preference"
      maxHeight="90dvh"
      zIndex={350}
      showFooterBorder={false}
      footer={
        <button
          type="button"
          onClick={handleConfirm}
          disabled={!canConfirm}
          className={`
            h-[58px]
            w-full
            rounded-full
            px-5
            text-[17px]
            font-semibold
            text-white
            shadow-[0_4px_0_rgba(0,0,0,0.16)]
            transition

            ${
              canConfirm
                ? `
                  bg-[#173f36]
                  active:translate-y-[1px]
                `
                : `
                  cursor-not-allowed
                  bg-[#173f36]/35
                  shadow-none
                `
            }
          `}
        >
          Confirm delivery preference
        </button>
      }
    >
      <div className="px-5 pb-5 pt-1 sm:px-7">
        <section
          className="
            overflow-hidden
            rounded-[22px]
            border
            border-[#DDE3E8]
            bg-white
          "
        >
          <div
            className="
              flex
              min-h-[72px]
              items-center
              gap-4
              border-b
              border-[#E8ECEF]
              px-5
            "
          >
            <FiCalendar
              className="
                shrink-0
                text-[28px]
                text-[#667085]
              "
            />

            <h3
              className="
                min-w-0
                flex-1
                text-[20px]
                font-bold
                text-[#111827]
              "
            >
              Schedule delivery
            </h3>

            {canConfirm && (
              <div
                className="
                  grid
                  h-9
                  w-9
                  shrink-0
                  place-items-center
                  rounded-full
                  bg-[#173f36]
                  text-white
                "
              >
                <FiCheck className="text-[22px]" />
              </div>
            )}
          </div>

          <div
            className="
              grid
              grid-cols-3
              border-b
              border-[#E8ECEF]
            "
          >
            {deliveryDates.map((date) => {
              const active = date.id === selectedDateId;

              const dateSelection = selectionsByDate[date.id];

              const dateSlot = findSlot(
                date.index,

                dateSelection?.deliveryType,

                dateSelection?.slotId,
              );

              const completed = Boolean(dateSlot);

              return (
                <button
                  key={date.id}
                  type="button"
                  onClick={() => setSelectedDateId(date.id)}
                  className={`
                      relative
                      min-w-0
                      px-1
                      pb-4
                      pt-4
                      text-center

                      ${active ? "text-[#111827]" : "text-[#667085]"}
                    `}
                >
                  <span
                    className={`
                        block
                        text-[17px]

                        ${active ? "font-bold" : "font-semibold"}
                      `}
                  >
                    {date.label}
                  </span>

                  <span
                    className="
                        mt-1
                        block
                        text-[14px]
                      "
                  >
                    {date.weekday}
                  </span>

                  {active && (
                    <span
                      className="
                          absolute
                          inset-x-0
                          bottom-0
                          h-[4px]
                          bg-[#173f36]
                        "
                    />
                  )}

                  {completed && !active && (
                    <span
                      className="
                            absolute
                            right-3
                            top-3
                            h-2
                            w-2
                            rounded-full
                            bg-[#173f36]
                          "
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div
            className="
              grid
              grid-cols-2
              gap-3
              border-b
              border-[#E8ECEF]
              px-4
              py-4
            "
          >
            {DELIVERY_TYPES.map((deliveryType) => {
              const selected = visibleDeliveryType === deliveryType.id;

              return (
                <button
                  key={deliveryType.id}
                  type="button"
                  onClick={() => handleDeliveryTypeChange(deliveryType.id)}
                  className={`
                      min-h-[50px]
                      rounded-full
                      border
                      px-3
                      text-[15px]
                      font-medium

                      ${
                        selected
                          ? `
                            border-[#173f36]
                            bg-[#173f36]/[0.04]
                            text-[#111827]
                          `
                          : `
                            border-[#DDE3E8]
                            bg-white
                            text-[#111827]
                          `
                      }
                    `}
                >
                  {deliveryType.label}
                </button>
              );
            })}
          </div>

          <div
            className="
              space-y-5
              px-4
              pb-6
              pt-4
            "
          >
            {deliveryGroups.map((group) => (
              <div key={group.id}>
                <div
                  className="
                      mb-3
                      flex
                      items-center
                      gap-3
                    "
                >
                  <span
                    className="
                        text-[25px]
                        leading-none
                      "
                  >
                    {group.icon}
                  </span>

                  <h4
                    className="
                        text-[18px]
                        font-medium
                        text-[#111827]
                      "
                  >
                    {group.title}
                  </h4>
                </div>

                <div
                  className="
                      grid
                      grid-cols-2
                      gap-3
                    "
                >
                  {group.slots.map((slot) => {
                    const selected = currentSelection?.slotId === slot.id;

                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => handleSlotSelect(slot.id)}
                        className={`
                              min-h-[80px]
                              rounded-[17px]
                              border
                              px-2
                              py-3
                              text-center

                              ${
                                selected
                                  ? `
                                    border-[#173f36]
                                    bg-[#173f36]/[0.045]
                                  `
                                  : `
                                    border-[#E5E8EB]
                                    bg-white
                                  `
                              }
                            `}
                      >
                        <span
                          className="
                                block
                                text-[16px]
                                font-medium
                                text-[#111827]
                              "
                        >
                          {slot.label}
                        </span>

                        <span
                          className="
                                mt-2
                                block
                                text-[13px]
                                text-[#7A8699]
                              "
                        >
                          {currency} {slot.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </MobileBottomSheet>
  );
}
