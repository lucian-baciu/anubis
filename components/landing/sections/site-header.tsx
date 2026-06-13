"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/88 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center">
          <div className="relative h-[60px] w-[198px]">
            <Image
              src="/logo.png"
              alt="Anubis"
              fill
              priority
              className="object-contain object-left"
              sizes="198px"
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Select defaultValue="week">
            <SelectTrigger className="w-[148px] sm:w-[176px]" aria-label="Perioada">
              <SelectValue placeholder="Alege perioada" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="day">Ultima zi</SelectItem>
              <SelectItem value="week">Ultima saptamana</SelectItem>
              <SelectItem value="month">Ultima luna</SelectItem>
            </SelectContent>
          </Select>
          <Button className="hidden sm:inline-flex">
            Raport
            <ArrowUpRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
