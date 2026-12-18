import { NewReviewForm } from "@/components/review/new-review-form";
import { AppFooter } from "@/components/ui/app-footer";
import { PageHeader } from "@/components/ui/page-header";

export default function NewReviewPage() {
  return (
    <div className="flex min-h-full w-full flex-col gap-6">
      <PageHeader
        className="mb-0"
        description="Connect a repository, upload Solidity, or target a deployed address — then choose which analysis stages to run."
        eyebrow="Reviews"
        title="New smart contract review"
      />

      <NewReviewForm />
      <AppFooter />
    </div>
  );
}
