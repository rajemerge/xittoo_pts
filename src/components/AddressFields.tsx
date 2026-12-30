"use client";
import {
  getDistricts,
  getLocalLevels,
  getProvinces,
  getWards,
} from "@itzsa/nepal-geo-data";
import { input } from "@/lib/ui";
import { Text, type F } from "./fields";

type Item = { id: number; nameNe: string; nameEn: string };

function Select({
  f,
  k,
  label,
  items,
  clear,
  req,
}: {
  f: F;
  k: string;
  label: string;
  items: readonly Item[];
  clear: string[];
  req: boolean;
}) {
  return (
    <label className="grid content-start gap-1">
      <span className="font-medium">
        {label}
        {req && <span className="text-err"> *</span>}
      </span>
      <select
        className={`${input(!!f.err[k])} disabled:bg-paper disabled:opacity-60`}
        value={f.v[k] ?? ""}
        disabled={!items.length}
        onChange={(e) => {
          f.set(k, e.target.value);
          clear.forEach((c) => f.set(c, ""));
        }}
      >
        <option value="">छान्नुहोस्</option>
        {items.map((x) => (
          <option key={x.id} value={x.nameEn}>
            {x.nameNe} ({x.nameEn})
          </option>
        ))}
      </select>
      {f.err[k] && <span className="text-sm text-err">{f.err[k]}</span>}
    </label>
  );
}

export default function AddressFields({
  f,
  prefix = "",
  req = true,
}: {
  f: F;
  prefix?: "" | "cur" | "guardian";
  req?: boolean;
}) {
  const key = (n: string) =>
    prefix ? prefix + n[0].toUpperCase() + n.slice(1) : n;
  const [pr, di, lo, wa, tole] = [
    "province",
    "district",
    "municipality",
    "ward",
    "tole",
  ].map(key);

  const provinces = getProvinces();
  const province = provinces.find((x) => x.nameEn === f.v[pr]);
  const districts = province ? getDistricts(province.id) : [];
  const district = districts.find((x) => x.nameEn === f.v[di]);
  const locals = district ? getLocalLevels(district.id) : [];
  const local = locals.find((x) => x.nameEn === f.v[lo]);
  const wards = local ? getWards(local.id) : [];

  return (
    <div className="grid gap-4 sm:col-span-2 sm:grid-cols-2 lg:grid-cols-6">
      <div className="grid content-start lg:col-span-2">
        <Select
          f={f}
          k={pr}
          label="प्रदेश"
          items={provinces}
          clear={[di, lo, wa]}
          req={req}
        />
      </div>
      <div className="grid content-start lg:col-span-2">
        <Select
          f={f}
          k={di}
          label="जिल्ला"
          items={districts}
          clear={[lo, wa]}
          req={req}
        />
      </div>
      <div className="grid content-start lg:col-span-2">
        <Select
          f={f}
          k={lo}
          label="पालिका"
          items={locals}
          clear={[wa]}
          req={req}
        />
      </div>
      <div className="grid content-start lg:col-span-2">
        <Select
          f={f}
          k={wa}
          label="वडा नं."
          items={wards}
          clear={[]}
          req={req}
        />
      </div>
      <div className="grid content-start sm:col-span-2 lg:col-span-4">
        <Text f={f} k={tole} label="टोल / सडक ठेगाना" req={false} />
      </div>
    </div>
  );
}
