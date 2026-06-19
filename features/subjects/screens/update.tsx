import { MarkdownEditor } from "@/components/markdown-editor";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { updateSubject } from "@/features/subjects/actions/update";
import {
  SourceParam,
  SubjectDto,
  SubjectStatusEnum,
} from "@/features/subjects/types";
import Link from "next/link";

interface Props {
  subject: SubjectDto;
  subjects: SubjectDto[];
  source: string;
}

export function UpdateSubjectScreen({ subject, subjects, source }: Props) {
  const updateWithParams = updateSubject.bind(null, subject.id, source);
  const otherSubjects = subjects.filter((s) => s.id !== subject.id);

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Edit Subject</h1>
        <Button asChild variant="outline">
          <Link
            href={`/subjects/${source === SourceParam.LISTING ? (subject.parent ? subject.parent?.id : "") : subject.id}`}
          >
            Back
          </Link>
        </Button>
      </div>
      <form action={updateWithParams} className="flex flex-col gap-4">
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="sequence">Sequence</FieldLabel>
            <Input
              id="sequence"
              name="sequence"
              type="number"
              required
              defaultValue={subject.sequence}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="title">Title</FieldLabel>
            <Input
              id="title"
              name="title"
              required
              defaultValue={subject.title}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="description">Description</FieldLabel>
            <textarea
              id="description"
              name="description"
              defaultValue={subject.description ?? ""}
              placeholder="Optional description"
              className="h-24 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            />
          </Field>
          <Field>
            <FieldLabel>Note</FieldLabel>
            <MarkdownEditor name="note" defaultValue={subject.note ?? ""} />
          </Field>
          <Field>
            <FieldLabel>Status</FieldLabel>
            <Select name="status" defaultValue={subject.status}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={SubjectStatusEnum.PENDING}>
                  Pending
                </SelectItem>
                <SelectItem value={SubjectStatusEnum.IN_PROGRESS}>
                  In Progress
                </SelectItem>
                <SelectItem value={SubjectStatusEnum.COMPLETED}>
                  Completed
                </SelectItem>
              </SelectContent>
            </Select>
          </Field>
          {otherSubjects.length > 0 && (
            <Field>
              <FieldLabel>Parent Subject</FieldLabel>
              <Select
                name="parent"
                defaultValue={
                  subject.parent != null
                    ? JSON.stringify(
                        otherSubjects.find((s) => s.id === subject.parent?.id),
                      )
                    : undefined
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="None (root subject)" />
                </SelectTrigger>
                <SelectContent>
                  {otherSubjects.map((s) => (
                    <SelectItem key={s.id} value={JSON.stringify(s)}>
                      {s.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          )}
        </FieldGroup>
        <Button type="submit" className="w-fit">
          Save Changes
        </Button>
      </form>
    </div>
  );
}
