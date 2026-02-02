"use client"

import { Button } from "@/components/ui/button"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { IconSearch } from "@tabler/icons-react"
import { Search } from "lucide-react"
import { useIssueFilterStore } from '@/stores/issueFilterStore';

export function SearchBar() {

  const { search, setSearch } = useIssueFilterStore();

  return (
    <Field orientation="horizontal">
      <Input className="h-10" type="search" placeholder="Search..."  onChange={(e) => setSearch(e.target.value)}/>
      <IconSearch className="cursor-pointer"/>
    </Field>
  )
}
