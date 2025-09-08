import React, { useState } from 'react';
import { View, TextInput, FlatList, Text } from 'react-native';
import NavigateStyle from './style';

interface SearchBarProps {
  data: string[];
}

const SearchBar: React.FC<SearchBarProps> = ({ data }) => {
  const [searchText, setSearchText] = useState('');
  const [filteredData, setFilteredData] = useState<string[]>(data);

  const handleSearch = (text: string) => {
    setSearchText(text);

    const filtered = data.filter((item) =>
      item.toLowerCase().includes(text.toLowerCase())
    );

    setFilteredData(filtered);
  };

  return (
    <View>
      <TextInput
        style={NavigateStyle.Text}
        placeholder="Search..."
        value={searchText}
        onChangeText={handleSearch}
      />
      <FlatList
        data={filteredData}
        renderItem={({ item }) => <Text>{item}</Text>}
        keyExtractor={(item) => item}
      />
    </View>
  );
};

export default SearchBar;
