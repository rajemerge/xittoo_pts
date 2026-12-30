import { logoutAction } from "@/app/admin/actions";

export function Masthead({
  admin = false,
  loggedIn = false,
}: {
  admin?: boolean;
  loggedIn?: boolean;
}) {
  return (
    <header className="noprint bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-2.5 px-5 pb-10 pt-9">
        <div className="flex items-center gap-3">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl p-1.5 shadow-md">
            <img
              src="/logo.jpg"
              alt="Xittoo Sewa"
              className="h-16 w-16 object-contain"
            />
          </div>

          <div className="space-y-0.5">
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Xittoo Sewa
            </h2>

            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C9D3EE]">
              Your Service Partner
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between gap-4">
          {/* <small className="text-[15px] text-[#C9D3EE]">
            पनौती प्राविधिक शिक्षालय · पनौती ०६, काभ्रेपलाञ्चोक
          </small> */}
          {loggedIn && (
            <form action={logoutAction}>
              <button className="rounded-full border border-white/40 px-4 py-1 text-sm hover:bg-white/10">
                लग आउट
              </button>
            </form>
          )}
        </div>
        <h1 className="font-head text-4xl font-bold sm:text-6xl">
          {admin ? "आवेदन व्यवस्थापन" : "तालीम आवेदन फाराम"}
        </h1>
        <span className="w-max rounded-full bg-gold px-3 py-0.5 text-[15px] font-semibold text-ink">
          {admin ? "Xittoo Sewa डेस्क" : "वि.सं. २०८३"}
        </span>
        {!admin && (
          <p className="max-w-[60ch] text-[#DCE4F8]">
            तलका चार चरण भर्नुहोस्। सबै जानकारी सही हुनुपर्छ; झुट्टा ठहरिएमा
            आवेदन अयोग्य हुन्छ।
          </p>
        )}
      </div>
      <div className="stripe" />
    </header>
  );
}

export function Footer() {
  return (
    <footer className="noprint bg-ink px-5 py-5 text-center text-[15px] text-[#C9D3EE]">
      पनौती प्राविधिक शिक्षालय · अनलाइन फाराम{" "}
      <b className="text-white">Xittoo Sewa</b> द्वारा व्यवस्थापित
    </footer>
  );
}
