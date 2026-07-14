package com.trannhatthanh.ltw2.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.trannhatthanh.ltw2.entity.Brand;

import java.util.List;
import java.util.Optional;

/**
 * Repository cho Brand entity.
 */
@Repository
public interface BrandRepository extends JpaRepository<Brand, Long> {

    Optional<Brand> findBySlug(String slug);

    boolean existsBySlug(String slug);

    boolean existsBySlugAndIdNot(String slug, Long id);

    List<Brand> findByStatusOrderBySortOrderAsc(Integer status);

    /** Đếm số sản phẩm thuộc thương hiệu */
    @Query("SELECT COUNT(p) FROM Product p WHERE p.brand.id = :brandId")
    Long countProductsByBrandId(@Param("brandId") Long brandId);

    @Query("SELECT b FROM Brand b WHERE LOWER(b.name) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Brand> searchByName(@Param("keyword") String keyword);
}
