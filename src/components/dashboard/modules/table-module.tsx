'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { exportToExcel } from '@/lib/utils'; // Assuming you have a utility for Excel export
import { Module } from '@/lib/types';
import { mockUsers } from '@/lib/mock-data'; // Using mock users for now

interface TableModuleProps {
  module: Module;
}

export function TableModule({ module }: TableModuleProps) {
  const [data, setData] = useState<any[]>([]);
  const [filteredData, setFilteredData] = useState<any[]>([]);
  const [filters, setFilters] = useState<Record<string, string>>({});

  const inputSchema = JSON.parse(module.inputSchema || '{}');
  const outputSchema = JSON.parse(module.outputSchema || '{}');

  useEffect(() => {
    // In a real application, you would fetch data from the n8nWebhookUrl
    // For now, we'll use the mockUsers data
    setData(mockUsers);
    setFilteredData(mockUsers);
  }, [module]);

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);

    let filtered = data;
    for (const filterKey in newFilters) {
      if (newFilters[filterKey] && newFilters[filterKey] !== 'all') {
        filtered = filtered.filter(item => item[filterKey] === newFilters[filterKey]);
      }
    }
    setFilteredData(filtered);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{module.name}</CardTitle>
        {Object.keys(inputSchema).length > 0 && (
          <div className="flex space-x-2 pt-4">
            {Object.entries(inputSchema).map(([key, field]) => {
              if ((field as any).type === 'select') {
                return (
                  <Select key={key} onValueChange={value => handleFilterChange(key, value)}>
                    <SelectTrigger>
                      <SelectValue placeholder={(field as any).label} />
                    </SelectTrigger>
                    <SelectContent>
                      {(field as any).options.map((option: string) => (
                        <SelectItem key={option} value={option}>{option}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                );
              } else {
                return <Input key={key} placeholder={(field as any).label} onChange={e => handleFilterChange(key, e.target.value)} />;
              }
            })}
          </div>
        )}
      </CardHeader>
      <CardContent>
        <Button onClick={() => exportToExcel(filteredData, module.name)}>Export to Excel</Button>
        <Table>
          <TableHeader>
            <TableRow>
              {Object.entries(outputSchema).map(([key, field]) => (
                <TableHead key={key}>{(field as any).label}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredData.map((row) => (
              <TableRow key={row.id}>
                {Object.keys(outputSchema).map(key => (
                  <TableCell key={key}>{row[key]}</TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
