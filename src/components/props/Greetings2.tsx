interface Greetings2Props {
  name?: string;
  timeOfDay?: "morning" | "afternoon" | "evening" | "night" | "day";
}

export default function Greetings2({
  name = "Guest",
  timeOfDay = "day",
}: Greetings2Props) {
  const greetingMessage = `Good ${timeOfDay}, ${name}!`;

  const timeColorMap: Record<
    NonNullable<Greetings2Props["timeOfDay"]>,
    string
  > = {
    morning: "text-blue-600",
    afternoon: "text-amber-600",
    evening: "text-indigo-600",
    night: "text-green-600",
    day: "text-red-600",
  };

  const color = timeColorMap[timeOfDay];

  return (
    <section className="p-4">
      <h1 className={`text-2xl font-semibold ${color}`}>
        {greetingMessage}
      </h1>
    </section>
  );
}



// export default function Greetings2({ name = "Guest", timeOfDay = "morning" }: Greetings2Props) {
//     const greetingMessage = `Good ${timeOfDay}, ${name}!`;
//     let color;

//     if (timeOfDay.trim().toLowerCase() === "morning") {
//         color = "text-blue-600";
//     } else if (timeOfDay.trim().toLowerCase() === "afternoon") {
//         color = "text-amber-600";
//     } else if (timeOfDay.trim().toLowerCase() === "evening") {
//         color = "text-indigo-600";
//     } else if (timeOfDay.trim().toLowerCase() === "night") {
//         color = "text-green-600";
//     } else {
//         color = "text-red-600";
//     }

//     return (
//         <section className="flex mb-4 p-4">
//             <h1 className={`text-2xl font-semibold ${color}`
//             }>
//                 {greetingMessage}
//             </h1>
//         </section>
//     )
// }




export function Greetings3({ name = "Guest", timeOfDay = "day" }: Greetings2Props) {
    const greetings = {
        morning: "Good morning",
        afternoon: "Good afternoon",
        evening: "Good evening",
        night: "Good night",
        day: "Hello"
    };
    const greeting = greetings[timeOfDay] || greetings.day;

return <h2>{greeting}, {name}!</h2>;
}