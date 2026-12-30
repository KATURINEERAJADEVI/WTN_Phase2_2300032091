
package com.mealmitra.menuservice;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import java.util.Arrays;
import java.util.List;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class MenuServiceTest {

    @Mock
    private MenuRepository menuRepository;

    @InjectMocks
    private MenuService menuService;

    @Test
    void addMenuItemTest() {
        MenuItem item = new MenuItem();

        when(menuRepository.save(item)).thenReturn(item);

        MenuItem result = menuService.addMenuItem(item);

        assertNotNull(result);
        verify(menuRepository).save(item);
    }

    @Test
    void getAllMenuItemsTest() {
        List<MenuItem> items = Arrays.asList(
                new MenuItem(), new MenuItem());

        when(menuRepository.findAll()).thenReturn(items);

        List<MenuItem> result = menuService.getAllMenuItems();

        assertEquals(2, result.size());
        verify(menuRepository).findAll();
    }

    @Test
    void getMenuByRestaurantTest() {
        List<MenuItem> items = Arrays.asList(new MenuItem());

        when(menuRepository.findByRestaurantId(1L))
                .thenReturn(items);

        List<MenuItem> result = menuService.getMenuByRestaurant(1L);

        assertEquals(1, result.size());
        verify(menuRepository).findByRestaurantId(1L);
    }
}
