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
import { createSubject } from "@/features/subjects/actions/create";
import { SubjectDto, SubjectStatusEnum } from "@/features/subjects/types";
import Link from "next/link";

interface Props {
  subject?: SubjectDto;
  subjects: SubjectDto[];
}

export function CreateSubjectScreen({ subject, subjects }: Props) {
  const parent = subject ? subject : null;

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Create Subject</h1>
        <Button asChild variant="outline">
          <Link href={parent ? `/subjects/${parent.id}` : `/subjects`}>
            Back
          </Link>
        </Button>
      </div>
      <form action={createSubject} className="flex max-w-lg flex-col gap-4">
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="sequence">Sequence</FieldLabel>
            <Input
              id="sequence"
              name="sequence"
              type="number"
              defaultValue={
                parent != null ? (parent.children?.length ?? 0) + 1 : 1
              }
              required
              placeholder="Subject sequence"
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="title">Title</FieldLabel>
            <Input
              id="title"
              name="title"
              required
              placeholder="Subject title"
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="description">Description</FieldLabel>
            <textarea
              id="description"
              name="description"
              placeholder="Optional description"
              className="h-24 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            />
          </Field>
          <Field>
            <FieldLabel>Status</FieldLabel>
            <Select name="status" defaultValue={SubjectStatusEnum.COMPLETED}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select status" />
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
          {subjects.length > 0 && (
            <Field>
              <FieldLabel>Parent Subject</FieldLabel>
              <Select
                name="parent"
                defaultValue={
                  parent != null
                    ? JSON.stringify(subjects.find((s) => s.id === parent?.id))
                    : undefined
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="None (root subject)" />
                </SelectTrigger>
                <SelectContent>
                  {subjects.map((subject) => (
                    <SelectItem
                      key={subject.id}
                      value={JSON.stringify(subject)}
                    >
                      {subject.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          )}
        </FieldGroup>
        <Button type="submit" className="w-fit">
          Create Subject
        </Button>
      </form>
    </div>
  );
}
