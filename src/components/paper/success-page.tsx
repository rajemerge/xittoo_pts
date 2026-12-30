import { Masthead, Footer } from "@/components/Brand";
import DownloadApplication from "@/components/paper/DownloadApplication";
import { btnPrimary } from "@/lib/ui";

export default async function Success({
  searchParams,
}: {
  searchParams: Promise<{ reg?: string }>;
}) {
  const { reg } = await searchParams;
  return (
    <>
      <Masthead />
      <main className="grid min-h-[55vh] place-items-center px-5 py-10">
        <div className="max-w-lg rounded-2xl border border-line bg-white p-8 text-center">
          <h2 className="font-head text-3xl font-semibold">आवेदन बुझाइयो</h2>
          <p className="mt-1">
            तपाईंको दर्ता नम्बर तल दिइएको छ। यो नम्बर सुरक्षित राख्नुहोस्।
          </p>
          <div className="my-5 rounded-xl border-2 border-dashed border-gold bg-goldsoft p-3 font-head text-4xl font-bold">
            {reg ?? "—"}
          </div>
          <p className="mb-5 text-sm text-muted">
            शिक्षालय वा Xittoo Sewa ले तपाईंले दिएको नम्बरमा सम्पर्क गर्नेछ।
          </p>
          <DownloadApplication reg={reg} />
          <a className={btnPrimary} href="/">
            नयाँ आवेदन भर्नुहोस्
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
