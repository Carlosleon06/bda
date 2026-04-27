package com.leonbon.esports.dto;

/**
 * Single segment for breadcrumb navigation (href null = current page).
 */
public class BreadcrumbItem {

    private final String label;
    private final String href;

    public BreadcrumbItem(String label, String href) {
        this.label = label;
        this.href = href;
    }

    public String getLabel() {
        return label;
    }

    public String getHref() {
        return href;
    }
}
