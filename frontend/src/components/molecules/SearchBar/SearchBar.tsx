import React, { useCallback } from 'react';
import { Spinner } from '@Components/atoms/Spinner';
import { ClearButton, SearchIcon, SearchWrapper, StyledSearchInput } from './SearchBar.styled';
import type { SearchBarProps } from './SearchBar.types';

const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  onClear,
  isLoading,
  placeholder = 'Search…',
  ...rest
}) => {
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value),
    [onChange]
  );

  return (
    <SearchWrapper>
      <SearchIcon aria-hidden="true">
        {isLoading ? <Spinner size="xs" /> : '🔍'}
      </SearchIcon>
      <StyledSearchInput
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        aria-label={placeholder}
        {...rest}
      />
      {value && onClear && (
        <ClearButton onClick={onClear} type="button" aria-label="Clear search">
          ×
        </ClearButton>
      )}
    </SearchWrapper>
  );
};

export default SearchBar;
