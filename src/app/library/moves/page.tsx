'use client';

import { useState, useMemo } from 'react';
import { PageContainer, PageHeader } from '@/components/layout/page-container';
import { MoveCard } from '@/components/cards/move-card';
import { Button } from '@/components/ui/button';
import { moves, getAllTags } from '@/data/moves';
import { Search, Filter, X } from '@/components/ui/icon';
import { cn } from '@/lib/utils';
import type { Difficulty } from '@/types';

const difficulties: Difficulty[] = ['beginner', 'intermediate', 'advanced'];

export default function MovesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | null>(null);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const allTags = useMemo(() => getAllTags(), []);

  const filteredMoves = useMemo(() => {
    return moves.filter((move) => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch =
          move.name.toLowerCase().includes(query) ||
          move.description.toLowerCase().includes(query) ||
          move.chineseName?.includes(query) ||
          move.tags.some((tag) => tag.toLowerCase().includes(query));
        if (!matchesSearch) return false;
      }

      // Difficulty filter
      if (selectedDifficulty && move.difficulty !== selectedDifficulty) {
        return false;
      }

      // Tags filter
      if (selectedTags.length > 0) {
        const hasAllTags = selectedTags.every((tag) => move.tags.includes(tag));
        if (!hasAllTags) return false;
      }

      return true;
    });
  }, [searchQuery, selectedDifficulty, selectedTags]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedDifficulty(null);
    setSelectedTags([]);
  };

  const hasActiveFilters = searchQuery || selectedDifficulty || selectedTags.length > 0;

  return (
    <PageContainer>
      <PageHeader
        title="All Moves"
        description={`${moves.length} Tai Chi movements to learn`}
      />

      {/* Search and Filter Bar */}
      <div className="sticky top-16 z-30 bg-background/80 backdrop-blur-lg -mx-4 px-4 py-3 mb-6 border-b border-border dark:border-border-dark">
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted dark:text-text-muted-dark" />
            <input
              type="text"
              placeholder="Search moves..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={cn(
                'w-full pl-10 pr-4 py-2.5 rounded-lg',
                'bg-surface-1 dark:bg-surface-1-dark',
                'border border-border dark:border-border-dark',
                'text-text-primary dark:text-text-primary-dark',
                'placeholder:text-text-muted dark:placeholder:text-text-muted-dark',
                'focus:outline-none focus:ring-2 focus:ring-jade focus:border-transparent'
              )}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Filter toggle */}
          <Button
            variant={showFilters ? 'primary' : 'outline'}
            size="icon"
            onClick={() => setShowFilters(!showFilters)}
            className="flex-shrink-0"
          >
            <Filter className="h-4 w-4" />
          </Button>
        </div>

        {/* Expanded filters */}
        {showFilters && (
          <div className="mt-4 space-y-4 animate-fade-in">
            {/* Difficulty */}
            <div>
              <label className="text-sm font-medium text-text-secondary dark:text-text-secondary-dark mb-2 block">
                Difficulty
              </label>
              <div className="flex flex-wrap gap-2">
                {difficulties.map((difficulty) => (
                  <button
                    key={difficulty}
                    onClick={() =>
                      setSelectedDifficulty(selectedDifficulty === difficulty ? null : difficulty)
                    }
                    className={cn(
                      'px-3 py-1.5 rounded-full text-sm font-medium transition-colors',
                      selectedDifficulty === difficulty
                        ? 'bg-jade text-white'
                        : 'bg-surface-1 dark:bg-surface-1-dark border border-border dark:border-border-dark text-text-secondary dark:text-text-secondary-dark hover:border-jade'
                    )}
                  >
                    {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div>
              <label className="text-sm font-medium text-text-secondary dark:text-text-secondary-dark mb-2 block">
                Tags
              </label>
              <div className="flex flex-wrap gap-2">
                {allTags.slice(0, 10).map((tag) => (
                  <button
                    key={tag}
                    onClick={() =>
                      setSelectedTags(
                        selectedTags.includes(tag)
                          ? selectedTags.filter((t) => t !== tag)
                          : [...selectedTags, tag]
                      )
                    }
                    className={cn(
                      'px-3 py-1.5 rounded-full text-sm font-medium transition-colors',
                      selectedTags.includes(tag)
                        ? 'bg-jade text-white'
                        : 'bg-surface-1 dark:bg-surface-1-dark border border-border dark:border-border-dark text-text-secondary dark:text-text-secondary-dark hover:border-jade'
                    )}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Clear filters */}
            {hasActiveFilters && (
              <Button variant="ghost" onClick={clearFilters} className="text-jade">
                Clear all filters
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Results count */}
      <p className="text-sm text-text-secondary dark:text-text-secondary-dark mb-4">
        Showing {filteredMoves.length} of {moves.length} moves
      </p>

      {/* Moves grid */}
      {filteredMoves.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredMoves.map((move) => (
            <MoveCard key={move.id} move={move} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-text-secondary dark:text-text-secondary-dark">
            No moves found matching your filters.
          </p>
          <Button variant="ghost" onClick={clearFilters} className="mt-2 text-jade">
            Clear filters
          </Button>
        </div>
      )}
    </PageContainer>
  );
}
