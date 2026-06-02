import { createSlice } from '@reduxjs/toolkit';
import { products } from '../../data/products';

const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: products,
    filteredItems: products,
    searchTerm: '',
    selectedCategory: 'All',
  },
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
      state.filteredItems = state.items.filter(item => 
        (item.name.toLowerCase().includes(state.searchTerm.toLowerCase()) || 
         item.description.toLowerCase().includes(state.searchTerm.toLowerCase())) &&
        (state.selectedCategory === 'All' || item.category === state.selectedCategory)
      );
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
      state.filteredItems = state.items.filter(item => 
        (item.name.toLowerCase().includes(state.searchTerm.toLowerCase()) || 
         item.description.toLowerCase().includes(state.searchTerm.toLowerCase())) &&
        (state.selectedCategory === 'All' || item.category === state.selectedCategory)
      );
    },
  },
});

export const { setSearchTerm, setSelectedCategory } = productSlice.actions;
export default productSlice.reducer;
