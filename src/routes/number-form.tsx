import React, { useMemo, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { endpoints } from "@/lib/api/endpoints";
import { createFileRoute } from "@tanstack/react-router";
import { Check, ChevronDown, Phone, Search } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

interface CountryNumberDetails {
  flag: string;
  idd: {
    root: string;
    suffixes: string[];
  };
  name: {
    common: string;
  };
}

export const Route = createFileRoute("/number-form")({
  loader: async () => {
    const response = await fetch(endpoints.getCountry);

    if (!response.ok) throw new Error("Failed to fetch country");

    return response.json();
  },
  component: NumberFormPage,
});

function NumberFormPage() {
  const data = Route.useLoaderData();

  const sortedData = useMemo(
    () =>
      [...data].sort(
        (itemA: CountryNumberDetails, itemB: CountryNumberDetails) =>
          itemA.name.common.localeCompare(itemB.name.common),
      ),
    [data],
  );

  return (
    <div className="w-full min-h-dvh bg-gray-50">
      <Navbar />

      <section className="pt-16 pb-8 px-6 max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full font-medium mb-4">
          <Phone className="w-4 h-4" />
          <span>Number Form</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-4">
          International Phone{" "}
          <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
            Number Input
          </span>
        </h1>
        <p className="text-base sm:text-lg text-gray-500 max-w-xl mx-auto leading-relaxed">
          A polished country code selector with animated dropdown, live search
          filtering, and flag previews — powered by the REST Countries API.
        </p>
      </section>

      <section className="flex justify-center px-6 pb-20">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-gray-100 p-8 sm:p-10">
          <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-6">
            Enter your number
          </p>
          <CountryCodeSelector countries={sortedData} />
        </div>
      </section>
    </div>
  );
}

const CountryCodeSelector = ({
  countries,
}: {
  countries: CountryNumberDetails[];
}) => {
  const [searchValue, setSearchValue] = useState("");
  const [number, setNumber] = useState<number | null>(null);
  const [selectedCountry, setSelectedCountry] = useState(
    countries[0].name.common,
  );
  const [isDropDownOpen, setIsDropDownOpen] = useState(false);

  const countryMap = useMemo(
    () =>
      countries.reduce(
        (acc, country) => {
          acc[country.name.common] = country;
          return acc;
        },
        {} as Record<string, CountryNumberDetails>,
      ),
    [countries],
  );

  const filteredCountries = countries.filter((country) =>
    country.name.common.toLowerCase().includes(searchValue.toLowerCase()),
  );

  const handleNumberChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    const numericValue = Number(value);
    if (!isNaN(numericValue)) {
      setNumber(numericValue);
    }
  };

  const handleSelectCountry = (name: string) => {
    setSelectedCountry(name);
    setIsDropDownOpen(false);
    setSearchValue("");
  };

  return (
    <div className="relative">
      <div className="h-fit flex items-center gap-2">
        <button
          onClick={() => setIsDropDownOpen((p) => !p)}
          className="w-1/4 self-stretch shrink-0 bg-gray-200 rounded-lg flex items-center justify-center gap-1"
        >
          {countryMap[selectedCountry].flag}
          <motion.div
            animate={{ rotate: isDropDownOpen ? -180 : 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            <ChevronDown size={18} color="#3D4B5F" />
          </motion.div>
        </button>
        <div className=" w-3/4 bg-gray-200 rounded-lg p-2 py-1.5 flex flex-col">
          <label className="text-xs text-gray-400 font-medium">
            Phone number
          </label>
          <div className="flex items-center">
            <span className="leading-0 text-gray-500">
              {getDialCode(countryMap[selectedCountry])}
            </span>
            <input
              type="text"
              value={number ?? ""}
              className="outline-0 px-1 w-full"
              onChange={handleNumberChange}
            />
          </div>
        </div>
      </div>
      <AnimatePresence>
        {isDropDownOpen && (
          <motion.div
            key="dropdown"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            style={{ originY: 0 }}
            className="z-50 w-full min-h-10 bg-white rounded-md absolute top-15 px-3 py-1 shadow-lg"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.15, delay: 0.08 }}
              className="w-full h-10 flex items-center border-b border-b-gray-200"
            >
              <Search size={20} color="#B8BFC6" className="shrink-0" />
              <input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="text-sm px-2 w-full outline-0"
                placeholder="Please search for your country"
              />
            </motion.div>
            <div
              data-lenis-prevent
              className="h-[220px] overflow-y-scroll overscroll-contain hide-scroll mt-1"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {filteredCountries.map((country) => {
                  return (
                    <motion.div
                      key={country.name.common}
                      layout
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -6 }}
                      transition={{ duration: 0.15, ease: "easeOut" }}
                    >
                      <CountryOption
                        flag={country.flag}
                        name={country.name.common}
                        selectedCountry={selectedCountry}
                        code={getDialCode(country)}
                        handleSelectCountry={handleSelectCountry}
                      />
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

interface CountryOptionProps {
  name: string;
  flag: string;
  code: string;
  selectedCountry: string;
  handleSelectCountry: (name: string) => void;
}

const CountryOption = React.memo(
  ({
    name,
    flag,
    code,
    selectedCountry,
    handleSelectCountry,
  }: CountryOptionProps) => {
    return (
      <div
        onClick={() => handleSelectCountry(name)}
        className={`flex items-center justify-between px-2 py-3 hover:bg-gray-200 rounded-xl transition-colors ease-in duration-200 cursor-pointer ${selectedCountry === name && ""}`}
      >
        <div className="flex items-center gap-2 text-sm">
          <span>{flag}</span>
          <span className="max-w-[140px] truncate">{name}</span>
          <span>({code})</span>
        </div>

        {selectedCountry === name && <Check size={16} color="#164E63" />}
      </div>
    );
  },
);

const getDialCode = (country: CountryNumberDetails) => {
  const { root, suffixes } = country.idd;

  if (!root) return "";

  if (root === "+1") {
    if (
      country.name.common === "United States" ||
      country.name.common === "Canada"
    ) {
      return "+1";
    }
  }

  return `${root}${suffixes?.[0] || ""}`;
};
