import { QueueLab } from "@/components/QueueLab";
import { defaultQueue } from "@/lib/sample-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Operations lab",
  description: "Steady-state M/M/c calculator with fictional emergency-desk rates.",
};

export default function OperationsPage() {
  return (
    <article className="page">
      <p className="eyebrow">Lesson 01</p>
      <h1>Operations lab</h1>
      <p className="lede">
        A fictional emergency desk starts at {defaultQueue.arrivalPerHour} arrivals per hour,{" "}
        {defaultQueue.servicePerHour} services per hour for each server, and {defaultQueue.servers} servers. The
        calculator is the steady-state M/M/c model, also called Erlang C. It assumes one queue, identical servers,
        Poisson arrivals, and exponential service. Real emergency departments break those assumptions.
      </p>
      <QueueLab />
      <section className="prose">
        <h2>How to read it</h2>
        <p>
          Utilization is arrivals divided by servers times the service rate. The sample opens at 62.5%. If you raise
          arrivals or cut servers until utilization reaches 100%, the model has no steady state and the page says so
          instead of printing an infinite wait.
        </p>
        <p>
          Mean wait in queue is the Erlang C probability of waiting, divided by unused service capacity. Time in
          system adds the mean service time, which is one divided by the service rate.
        </p>
      </section>
    </article>
  );
}
