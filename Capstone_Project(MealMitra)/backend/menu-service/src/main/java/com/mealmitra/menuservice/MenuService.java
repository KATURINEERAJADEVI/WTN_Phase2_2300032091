
package com.mealmitra.menuservice;

import java.util.List;

import org.springframework.stereotype.Service;

@Service
public class MenuService {

    private final MenuRepository menuRepository;

    public MenuService(MenuRepository menuRepository) {
        this.menuRepository = menuRepository;
    }

    public MenuItem addMenuItem(MenuItem item) {
        return menuRepository.save(item);
    }

    public List<MenuItem> getAllMenuItems() {
        return menuRepository.findAll();
    }

    public List<MenuItem> getMenuByRestaurant(Long restaurantId) {
        return menuRepository.findByRestaurantId(restaurantId);
    }

    public MenuItem getMenuItemById(Long id) {
        return menuRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Menu item not found"));
    }

    public MenuItem updateMenuItem(Long id, MenuItem details) {
        MenuItem item = getMenuItemById(id);

        item.setRestaurantId(details.getRestaurantId());
        item.setName(details.getName());
        item.setDescription(details.getDescription());
        item.setPrice(details.getPrice());
        item.setCategory(details.getCategory());

        return menuRepository.save(item);
    }

    public void deleteMenuItem(Long id) {
        if (!menuRepository.existsById(id)) {
            throw new RuntimeException("Menu item not found");
        }
        menuRepository.deleteById(id);
    }
}
