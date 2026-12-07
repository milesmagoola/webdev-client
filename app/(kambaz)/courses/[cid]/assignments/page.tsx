"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { FaPlus, FaSearch } from "react-icons/fa";
import AssignmentItem from "./AssignmentItem";
import * as client from "../../client";

type Assignment = {
  _id: string;
  title: string;
  points?: number;
  due?: string;
  availableFrom?: string;
};

const day = (d?: string) => (d ? d.slice(0, 10) : "n/a");

export default function Assignments() {
  const { cid } = useParams<{ cid: string }>();
  const [assignments, setAssignments] = useState<Assignment[]>([]);

  const refresh = useCallback(async () => {
    setAssignments(await client.findAssignmentsForCourse(cid));
  }, [cid]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const onAdd = async () => {
    await client.createAssignmentForCourse(cid, {
      title: "New Assignment",
      description: "",
      points: 100,
    });
    await refresh();
  };

  const onDelete = async (id: string) => {
    await client.deleteAssignment(id);
    await refresh();
  };

  return (
    <div id="wd-assignments">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="relative">
          <FaSearch className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-neutral-500" />
          <input
            placeholder="Search for Assignments"
            id="wd-search-assignment"
            className="rounded border py-1.5 pr-3 pl-9 text-sm"
          />
        </div>
        <div className="flex gap-2">
          <button
            id="wd-add-assignment-group"
            type="button"
            className="inline-flex items-center gap-1 rounded border px-3 py-1.5 text-sm"
          >
            <FaPlus /> Group
          </button>
          <button
            id="wd-add-assignment"
            type="button"
            onClick={onAdd}
            className="inline-flex items-center gap-1 rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
          >
            <FaPlus /> Assignment
          </button>
        </div>
      </div>
      <h3
        id="wd-assignments-title"
        className="mb-3 flex items-center justify-between rounded bg-neutral-200 p-3 text-lg"
      >
        <span>ASSIGNMENTS 40% of Total</span>
        <button
          type="button"
          className="inline-flex items-center rounded border bg-white px-2 py-0.5 text-sm"
        >
          <FaPlus />
        </button>
      </h3>
      <ul id="wd-assignment-list" className="m-0 list-none p-0">
        {assignments.map((assignment) => (
          <AssignmentItem
            key={assignment._id}
            cid={cid}
            aid={assignment._id}
            title={assignment.title}
            details={`Multiple Modules | Not available until ${day(assignment.availableFrom)} | Due ${day(assignment.due)} | ${assignment.points} pts`}
            onDelete={() => onDelete(assignment._id)}
          />
        ))}
      </ul>
    </div>
  );
}
