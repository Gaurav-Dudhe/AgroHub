package com.app.agri.service.impl;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import com.app.agri.dto.BaseDto;
import com.app.agri.dto.ProductDto;
import com.app.agri.entity.BaseEntity;
import com.app.agri.entity.Category;
import com.app.agri.entity.Product;
import com.app.agri.entity.User;
import com.app.agri.exception.AlreadyExistsException;
import com.app.agri.exception.ContentNotFound;
import com.app.agri.exception.InvalidRequestException;
import com.app.agri.repository.CategoryRepository;
import com.app.agri.repository.ProductRepository;
import com.app.agri.repository.UserRepository;
import com.app.agri.service.*;

@Service
public class ProductServiceImpl extends ConversionService implements ProductService {

    @Autowired
    private ProductRepository productRepo;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private UserRepository userRepository;

    @Override
    public byte[] getProductImage(int productId) {
        Optional<Product> optionalProduct = productRepo.findById(productId);
        if (!optionalProduct.isPresent()) {
            // Avoid throwing checked exception from service – return 404 for REST semantics
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Product does not exist");
        }
        Product product = optionalProduct.get();
        return product.getProductImage();
    }

    @Override
    public ProductDto uploadProductImage(int productId, MultipartFile file) {
        try {
            Optional<Product> optionalProduct = productRepo.findById(productId);
            if (!optionalProduct.isPresent()) {
                // map to 404 instead of checked exception
                throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Product does not exist");
            }
            Product product = optionalProduct.get();
            product.setProductImage(file.getBytes());
            productRepo.save(product);
            return (ProductDto) super.convertEntityToDto(product, ProductDto.class);
        } catch (ResponseStatusException rse) {
            throw rse; // keep 404 as-is
        } catch (Exception e) {
            throw new RuntimeException("Failed to upload product image: " + e.getMessage(), e);
        }
    }

    @Override
    public List<ProductDto> findAllProducts() {
        try {
            List<Product> products = productRepo.findByIsActive(Boolean.TRUE);
            if (products == null) return null;

            return products.stream()
                    .map(p -> (ProductDto) super.convertEntityToDto(p, ProductDto.class))
                    .collect(Collectors.toList());
        } catch (Exception e) {
            throw new RuntimeException(e.getMessage(), e);
        }
    }

    @Override
    public ProductDto findProductById(int id) {
        try {
            Optional<Product> optionalProduct = productRepo.findById(id);

            if (!optionalProduct.isPresent()) {
                // use 404 instead of checked exception
                throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Product does not exists");
            } else {
                Product product = optionalProduct.get();
                if (product.getIsActive() == Boolean.FALSE) {
                    throw new InvalidRequestException("Product is deleted/Inactive");
                }
                ProductDto productDto = (ProductDto) super.convertEntityToDto(product, ProductDto.class);
                productDto.setCategoryId(product.getCategory().getCategoryId());
                productDto.setUserId(product.getUser().getUserId());
                return productDto;
            }
        } catch (ResponseStatusException rse) {
            throw rse;
        } catch (Exception e) {
            throw new RuntimeException(e.getMessage(), e);
        }
    }

    @Override
    public ProductDto addProduct(ProductDto p) {
        try {
            double finalPrice = (p.getProductPrice() - (p.getProductPrice() * p.getDiscount()) / 100);
            p.setFinalPrice(finalPrice);

            Product existing = productRepo.findByProductName(p.getProductName());
            if (existing != null) {
                throw new AlreadyExistsException("Product is already Exists");
            }

            Product product = (Product) convertDtoToEntity(p, Product.class);
            Product savedProduct = productRepo.save(product);
            // Convert saved entity (with generated ID) back to DTO
            ProductDto savedDto = (ProductDto) super.convertEntityToDto(savedProduct, ProductDto.class);
            return savedDto;
        } catch (Exception e) {
            throw new RuntimeException(e.getMessage(), e);
        }
    }

    public Product convertDtoToEntity(BaseDto src, Class<? extends BaseEntity> dest) {
        try {
            ProductDto productDto = (ProductDto) src;
            Product product = (Product) super.convertDtoToEntity(src, dest);

            Optional<Category> optionalCategory = categoryRepository.findById(productDto.getCategoryId());
            Optional<User> optionalUser = userRepository.findById(productDto.getUserId());

            if (!optionalCategory.isPresent()) {
                // keep your custom exception internally if you want, it’s caught below
                throw new ContentNotFound("Invalid Category");
            }
            if (!optionalUser.isPresent()) {
                throw new ContentNotFound("Invalid User");
            }

            product.setCategory(optionalCategory.get());
            product.setUser(optionalUser.get());
            return product;

        } catch (ResponseStatusException rse) {
            throw rse;
        } catch (Exception e) {
            // wrap checked ContentNotFound etc. – callers of this method already catch RuntimeException
            throw new RuntimeException(e.getMessage(), e);
        }
    }

    @Override
    public List<ProductDto> findProductsByCategory(int categoryId) {
        try {
            List<Product> products = productRepo.findByCategory_CategoryIdAndIsActive(categoryId, Boolean.TRUE);
            if (products == null) return null;

            return products.stream()
                    .map(p -> (ProductDto) super.convertEntityToDto(p, ProductDto.class))
                    .collect(Collectors.toList());
        } catch (Exception e) {
            throw new RuntimeException(e.getMessage(), e);
        }
    }

    @Override
    public List<ProductDto> findProductsByUser(int userId) {
        try {
            List<Product> products = productRepo.findByUser_UserIdAndIsActive(userId, Boolean.TRUE);
            if (products == null) return null;

            return products.stream()
                    .map(p -> (ProductDto) super.convertEntityToDto(p, ProductDto.class))
                    .collect(Collectors.toList());
        } catch (Exception e) {
            throw new RuntimeException(e.getMessage(), e);
        }
    }

    @Override
    public List<ProductDto> findProductsByCategoryAndUser(int categoryId, int userId) {
        try {
            List<Product> products = productRepo
                    .findByCategory_CategoryIdAndUser_UserIdAndIsActive(categoryId, userId, Boolean.TRUE);
            if (products == null) return null;

            return products.stream()
                    .map(p -> (ProductDto) super.convertEntityToDto(p, ProductDto.class))
                    .collect(Collectors.toList());
        } catch (Exception e) {
            throw new RuntimeException(e.getMessage(), e);
        }
    }

    @Override
    public Boolean deleteProduct(int productId) {
        try {
            Optional<Product> optionalProduct = productRepo.findById(productId);
            if (!optionalProduct.isPresent()) {
                throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Product does not exists");
            }
            Product product = optionalProduct.get();
            product.setIsActive(Boolean.FALSE);
            productRepo.save(product);
            return Boolean.TRUE;
        } catch (ResponseStatusException rse) {
            throw rse;
        } catch (Exception e) {
            throw new RuntimeException(e.getMessage(), e);
        }
    }

    @Override
    public ProductDto updateProduct(ProductDto productDto, int productid) {
        try {
            Optional<Product> up = productRepo.findById(productid);
            if (!up.isPresent()) {
                throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Product does not exist");
            }

            Product existingProduct = up.get();
            Product updatedProduct = (Product) convertDtoToEntity(productDto, Product.class);
            updatedProduct.setProductId(productid);

            // Only update image if a new one is provided
            if (productDto.getProductImage() == null || productDto.getProductImage().isEmpty()) {
                updatedProduct.setProductImage(existingProduct.getProductImage());
            }
            // else, productImage is already set from DTO (converted from base64 in convertDtoToEntity)

            productRepo.save(updatedProduct);
            return productDto;
        } catch (ResponseStatusException rse) {
            throw rse;
        } catch (Exception e) {
            throw new RuntimeException(e.getMessage(), e);
        }
    }
}
