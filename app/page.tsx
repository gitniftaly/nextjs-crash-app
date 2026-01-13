import EventCard from "@/components/EventCard";
import ExpButton from "@/components/ExpButton";
import React from "react";
import { events } from "@/lib/constants";

const page = () => {
  return (
    <section>
      <h1 className="text-center">welcome to nextjs 16 crash app!</h1>
      <p className="text-center mt-7">
        Hackathons, Meetups, and Conferences, All in one palace
      </p>
      <ExpButton />
      <div className="mt-20">
        <h3>Featured Events</h3>
        <ul className="events list-none">
          {events.map((event) => (
            <li key={event.title} className="">
              <EventCard {...event} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default page;
