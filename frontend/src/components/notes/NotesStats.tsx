import React from 'react';
import { motion } from 'framer-motion';
import { Note } from '@/types';

interface NotesStatsProps {
  notes: Note[];
  filteredNotes: Note[];
  searchTerm: string;
}

export const NotesStats: React.FC<NotesStatsProps> = ({ notes, filteredNotes, searchTerm }) => {
  const totalNotes = notes.length;
  const totalWords = notes.reduce((acc, note) => {
    const wordCount = note.note_content ? note.note_content.split(/\s+/).length : 0;
    return acc + wordCount;
  }, 0);

  const recentNotes = notes.filter(note => {
    const noteDate = new Date(note.created_on);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return noteDate >= weekAgo;
  }).length;

  const stats = [
    {
      name: 'Total Notes',
      value: totalNotes,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      color: 'text-blue-600 bg-blue-100'
    },
    {
      name: 'Total Words',
      value: totalWords.toLocaleString(),
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
        </svg>
      ),
      color: 'text-green-600 bg-green-100'
    },
    {
      name: 'This Week',
      value: recentNotes,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      color: 'text-purple-600 bg-purple-100'
    }
  ];

  if (searchTerm && filteredNotes.length > 0) {
    stats.push({
      name: 'Search Results',
      value: filteredNotes.length,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
      color: 'text-orange-600 bg-orange-100'
    });
  }

  return (
    <motion.div 
      className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.3 }}
    >
      {stats.map((stat, index) => (
        <motion.div
          key={stat.name}
          className="bg-white rounded-lg shadow-sm border border-gray-200 p-4"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex items-center">
            <div className={`p-2 rounded-lg ${stat.color}`}>
              {stat.icon}
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">{stat.name}</p>
              <p className="text-lg font-semibold text-gray-900">{stat.value}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};
