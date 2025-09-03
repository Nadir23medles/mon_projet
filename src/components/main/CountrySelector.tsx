'use client';

import { useState } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { countries } from '@/lib/placeholder-data';

export default function CountrySelector() {
  const [selectedCountry, setSelectedCountry] = useState('FR');

  const country = countries.find(c => c.code === selectedCountry);

  return (
    <Select value={selectedCountry} onValueChange={setSelectedCountry}>
      <SelectTrigger className="w-auto border-none bg-transparent shadow-none focus:ring-0">
        <SelectValue asChild>
          <div className="flex items-center gap-2">
            <span>{country?.flag}</span>
            <span className="hidden sm:inline">{country?.name}</span>
          </div>
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {countries.map(c => (
          <SelectItem key={c.code} value={c.code}>
            <div className="flex items-center gap-2">
              <span>{c.flag}</span>
              <span>{c.name}</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
