"use client";

import React from "react";
import { useMemo, useState } from "react";
import countryList from "react-select-country-list";
import { Controller } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Check, ChevronsUpDown } from "lucide-react";
import ReactCountryFlag from "react-country-flag";

const countryCodeToFlag = (code?: string) => {
  if (!code) return null;
  try {
    const cc = code.toUpperCase();
    // Convert ASCII A-Z to regional indicator symbols
    const points = [...cc].map((c) => 127397 + c.charCodeAt(0));
    return String.fromCodePoint(...points);
  } catch {
    return null;
  }
};

const CountrySelectField = ({ name, label, control, error, required = false, description }: CountrySelectProps) => {
  const [open, setOpen] = useState(false);

  const options = useMemo(() => countryList().getData() as Option[], []);

  return (
    <div className="space-y-2">
      <Label htmlFor={name} className="form-label">
        {label}
      </Label>

      <Controller
        name={name}
        control={control}
        rules={{ required: required ? `Please select ${label.toLowerCase()}` : false }}
        render={({ field }) => {
          const selected = options.find((o) => o.label === field.value);
          return (
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <Button
                  id={name}
                  variant="outline"
                  role="combobox"
                  aria-expanded={open}
                  className="select-trigger w-full justify-between"
                >
                  <span className="flex items-center gap-2 truncate">
                    {selected?.value && (
                      <ReactCountryFlag countryCode={selected.value} svg className="shrink-0" style={{ width: '1.25rem', height: '1.25rem' }} aria-label={selected.label} />
                    )}
                    <span className="truncate">
                      {selected ? selected.label : `Select ${label.toLowerCase()}`}
                    </span>
                  </span>
                  <ChevronsUpDown className="opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="p-0 w-[--radix-popover-trigger-width]">
                <Command>
                  <CommandInput placeholder={`Search ${label.toLowerCase()}...`} />
                  <CommandList>
                    <CommandEmpty>No country found.</CommandEmpty>
                    <CommandGroup>
                      {options.map((opt) => {
                        const isSelected = field.value === opt.label;
                        return (
                          <CommandItem
                            key={opt.value}
                            value={opt.label}
                            onSelect={() => {
                              field.onChange(opt.label);
                              setOpen(false);
                            }}
                          >
                            <ReactCountryFlag countryCode={opt.value} svg className="mr-2" style={{ width: '1.25rem', height: '1.25rem' }} aria-label={opt.label} />
                            <span className="flex-1 truncate">{opt.label}</span>
                            <Check className={isSelected ? "opacity-100" : "opacity-0"} />
                          </CommandItem>
                        );
                      })}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
              {error ? (
                <p className="text-sm text-red-500 mt-1">{error.message}</p>
              ) : description ? (
                <p className="text-sm text-muted-foreground mt-1">{description}</p>
              ) : null}
            </Popover>
          );
        }}
      />
    </div>
  );
};
export default CountrySelectField;
