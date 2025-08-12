
	package com.app.agri.service;

import java.util.List;

import javax.validation.Valid;

import com.app.agri.dto.ProductDto;
import com.app.agri.exception.ContentNotFound;

public interface ProductService {

	List<ProductDto> findAllProducts();

	ProductDto findProductById(int id);

	ProductDto addProduct(@Valid ProductDto p);

	List<ProductDto> findProductsByCategory(int categoryId);

	Boolean deleteProduct(int productId);

	ProductDto updateProduct( ProductDto product, int id);

	List<ProductDto> findProductsByCategoryAndUser(int categoryId, int userId);
	
	 List<ProductDto> findProductsByUser(int userId);

		// Upload product image as blob
		ProductDto uploadProductImage(int productId, org.springframework.web.multipart.MultipartFile file);

		// Get product image as byte array
		byte[] getProductImage(int productId) ;
	}
