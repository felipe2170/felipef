import type { RecordGroup } from "@/lib/research-records";

/** Label for the progress of an output. The style follows the group. */
export function StatusTag({
  group,
  children,
}: {
  group: RecordGroup;
  children: string;
}) {
  return <span className={`status-tag status-tag--${group}`}>{children}</span>;
}
