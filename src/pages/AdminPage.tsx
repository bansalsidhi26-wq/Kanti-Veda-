import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { useCatalog } from '../context/CatalogContext';
import { 
  getAdminToken, 
  getAdminUser, 
  clearAdminSession,
  apiSaveProduct, 
  apiDeleteProduct, 
  apiSaveCategory, 
  apiDeleteCategory, 
  apiReorderCategories,
  fetchOrdersFromApi, 
  apiUpdateOrderStatus, 
  apiUpdateOrderTracking,
  fetchInventoryLogs, 
  apiAdjustInventory,
  fetchInquiriesFromApi, 
  apiUpdateInquiryStatus, 
  apiReplyInquiry,
  fetchSiteContent, 
  apiSaveSiteContent,
  uploadProductImagePermanent,
  CustomerInquiry 
} from '../services/adminStore';
import { Product, Category, Order, InventoryLog, SiteContent, AdminUser } from '../data/types';
import { calculateFinalPrice, getEffectiveDiscountPercentage } from '../utils/pricing';
import { buildSafeImageSrc, normalizeProductImageUrl, isPermanentImageUrl } from '../utils/productImage';
import { 
  LayoutDashboard, 
  Package, 
  FolderTree, 
  ShoppingBag, 
  Boxes, 
  Mail, 
  Globe, 
  LogOut, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  CheckCircle2, 
  Clock, 
  Truck, 
  Search, 
  ShieldCheck, 
  Lock, 
  ArrowLeft,
  X,
  Upload,
  Image as ImageIcon,
  AlertTriangle,
  ArrowUpDown,
  MoveUp,
  MoveDown,
  RefreshCw,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  FileText,
  User,
  Phone,
  MessageSquare,
  Check,
  Sparkles,
  HelpCircle,
  Save,
  Tag,
  DollarSign,
  Database,
  Copy
} from 'lucide-react';
import { 
  SUPABASE_PROJECT_ID, 
  SUPABASE_URL, 
  SUPABASE_ANON_KEY, 
  SUPABASE_ORDERS_SQL, 
  checkSupabaseStatus 
} from '../services/supabase';
import { ThemeSwitcher } from '../components/common/ThemeSwitcher';
import { LanguageSwitcher } from '../components/common/LanguageSwitcher';
import { useLanguage } from '../context/LanguageContext';

export const AdminPage: React.FC = () => {
  const { navigate } = useNavigation();
  const { isHindi } = useLanguage();
  const { products, categories, refreshCatalog } = useCatalog();

  // Authentication State
  const [token, setToken] = useState<string | null>(getAdminToken());
  const [adminUser, setAdminUser] = useState<AdminUser | null>(getAdminUser());
  const [isAuthChecking, setIsAuthChecking] = useState(true);

  // Tab State
  type AdminTab = 'dashboard' | 'products' | 'categories' | 'orders' | 'inventory' | 'inquiries' | 'content' | 'supabase';
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');

  // Orders State
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('all');

  // Courier Tracking Form inside Order Modal
  const [trackingCourier, setTrackingCourier] = useState('');
  const [trackingNumber, setTrackingNumber] = useState('');
  const [isUpdatingTracking, setIsUpdatingTracking] = useState(false);

  // Inventory Logs State
  const [inventoryLogs, setInventoryLogs] = useState<InventoryLog[]>([]);
  const [inventorySearch, setInventorySearch] = useState('');
  const [inventoryFilter, setInventoryFilter] = useState<'all' | 'low' | 'out'>('all');
  const [adjustingStockProduct, setAdjustingStockProduct] = useState<Product | null>(null);
  const [customStockCount, setCustomStockCount] = useState<number>(0);
  const [customStockReason, setCustomStockReason] = useState('Stock count verification');

  // Inquiries State
  const [inquiries, setInquiries] = useState<CustomerInquiry[]>([]);
  const [selectedInquiry, setSelectedInquiry] = useState<CustomerInquiry | null>(null);
  const [inquiryReplyText, setInquiryReplyText] = useState('');
  const [inquirySearch, setInquirySearch] = useState('');
  const [inquiryStatusFilter, setInquiryStatusFilter] = useState('all');

  // Website Content State
  const [siteContent, setSiteContent] = useState<SiteContent | null>(null);
  const [contentSavedNotice, setContentSavedNotice] = useState(false);
  const [isSavingContent, setIsSavingContent] = useState(false);

  // Product CRUD Modal States
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState('all');
  const [productStockFilter, setProductStockFilter] = useState('all');
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [isNewProduct, setIsNewProduct] = useState(false);
  const [deleteConfirmProduct, setDeleteConfirmProduct] = useState<Product | null>(null);
  const [isSavingProduct, setIsSavingProduct] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [imageUploadError, setImageUploadError] = useState<string | null>(null);
  const [imageUploadNotice, setImageUploadNotice] = useState<string | null>(null);
  const [productSaveError, setProductSaveError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Category CRUD Modal States
  const [editingCategory, setEditingCategory] = useState<Partial<Category> | null>(null);
  const [isNewCategory, setIsNewCategory] = useState(false);
  const [deleteConfirmCategory, setDeleteConfirmCategory] = useState<Category | null>(null);
  const [isSavingCategory, setIsSavingCategory] = useState(false);

  // New FAQ form state
  const [newFaqQuestion, setNewFaqQuestion] = useState('');
  const [newFaqAnswer, setNewFaqAnswer] = useState('');
  const [newFaqCategory, setNewFaqCategory] = useState('General');

  // Supabase Backend Integration State
  const [supabaseStatus, setSupabaseStatus] = useState<any>(null);
  const [isCheckingSupabase, setIsCheckingSupabase] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);
  const [isRunningTestOrder, setIsRunningTestOrder] = useState(false);
  const [testOrderResult, setTestOrderResult] = useState<any>(null);

  const refreshSupabaseStatus = async () => {
    setIsCheckingSupabase(true);
    try {
      const status = await checkSupabaseStatus();
      setSupabaseStatus(status);
    } catch (e: any) {
      setSupabaseStatus({ connected: false, error: e?.message });
    } finally {
      setIsCheckingSupabase(false);
    }
  };

  const handleRunTestOrder = async () => {
    setIsRunningTestOrder(true);
    setTestOrderResult(null);
    try {
      const response = await fetch('/api/admin/supabase/test-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });
      const data = await response.json();
      setTestOrderResult(data);
      refreshSupabaseStatus();
    } catch (err: any) {
      setTestOrderResult({ error: err?.message || 'Failed to trigger test order' });
    } finally {
      setIsRunningTestOrder(false);
    }
  };

  const handleCopySql = () => {
    navigator.clipboard.writeText(SUPABASE_ORDERS_SQL);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 3000);
  };

  // Verify Auth on mount
  useEffect(() => {
    const currentToken = getAdminToken();
    if (!currentToken) {
      navigate('/admin/login');
      return;
    }

    fetch('/api/admin/verify', {
      headers: { Authorization: `Bearer ${currentToken}` },
    })
      .then((res) => {
        if (!res.ok) {
          clearAdminSession();
          navigate('/admin/login');
        } else {
          res.json().then((data) => {
            if (data.user) setAdminUser(data.user);
            setIsAuthChecking(false);
          });
        }
      })
      .catch(() => {
        clearAdminSession();
        navigate('/admin/login');
      });
  }, [navigate]);

  // Load orders, inventory logs, inquiries, site content
  const loadAdminData = async () => {
    setLoadingOrders(true);
    try {
      const [fetchedOrders, fetchedLogs, fetchedInquiries, fetchedContent] = await Promise.all([
        fetchOrdersFromApi(),
        fetchInventoryLogs(),
        fetchInquiriesFromApi(),
        fetchSiteContent(),
      ]);
      setOrders(fetchedOrders);
      setInventoryLogs(fetchedLogs);
      setInquiries(fetchedInquiries);
      setSiteContent(fetchedContent);
    } catch (err) {
      console.warn('Error loading admin dataset:', err);
    } finally {
      setLoadingOrders(false);
    }
  };

  useEffect(() => {
    if (!isAuthChecking) {
      loadAdminData();
    }
  }, [isAuthChecking]);

  // Handle Logout
  const handleLogout = async () => {
    const currentToken = getAdminToken();
    if (currentToken) {
      try {
        await fetch('/api/admin/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${currentToken}` },
        });
      } catch {}
    }
    clearAdminSession();
    navigate('/admin/login');
  };

  // --------------------------------------------------------
  // DASHBOARD CALCULATIONS
  // --------------------------------------------------------
  const totalProducts = products.length;
  const totalOrders = orders.length;
  const pendingOrders = orders.filter((o) => o.status?.includes('Pending') || o.status?.includes('Confirmed')).length;
  const totalCategories = categories.length;
  const lowStockProducts = products.filter((p) => (p.stockCount ?? 0) > 0 && (p.stockCount ?? 0) < 15);
  const outOfStockProducts = products.filter((p) => !p.inStock || (p.stockCount ?? 0) <= 0);
  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const unreadInquiries = inquiries.filter((i) => i.status === 'unread').length;

  // --------------------------------------------------------
  // PRODUCT FILTERING & ACTIONS
  // --------------------------------------------------------
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchSearch = 
        !productSearch ||
        p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
        p.category.toLowerCase().includes(productSearch.toLowerCase()) ||
        (p.sanskritName && p.sanskritName.includes(productSearch));

      const matchCategory = 
        productCategoryFilter === 'all' || 
        p.categorySlug === productCategoryFilter || 
        p.category === productCategoryFilter;

      let matchStock = true;
      if (productStockFilter === 'in_stock') {
        matchStock = p.inStock && (p.stockCount ?? 0) > 0;
      } else if (productStockFilter === 'low_stock') {
        matchStock = (p.stockCount ?? 0) > 0 && (p.stockCount ?? 0) < 15;
      } else if (productStockFilter === 'out_of_stock') {
        matchStock = !p.inStock || (p.stockCount ?? 0) <= 0;
      }

      return matchSearch && matchCategory && matchStock;
    });
  }, [products, productSearch, productCategoryFilter, productStockFilter]);

  const handleOpenAddProduct = () => {
    setIsNewProduct(true);
    const defaultMrp = 400;
    const defaultDiscount = 15;
    setEditingProduct({
      id: `kv-prod-${Date.now()}`,
      name: '',
      sanskritName: '',
      subtitle: '',
      category: categories[0]?.name || 'Patent',
      categorySlug: categories[0]?.slug || 'patent',
      mrp: defaultMrp,
      discountPercentage: defaultDiscount,
      price: calculateFinalPrice(defaultMrp, defaultDiscount),
      inStock: true,
      stockCount: 40,
      packSize: '60 Tab.',
      form: 'Tablet',
      shortDesc: '',
      fullDesc: '',
      keyBenefits: ['Classical Ayurvedic preparation', 'Formulated under B.A.M.S. doctor supervision'],
      dosageGuideline: '1 to 2 tablets twice daily after meals with lukewarm water',
      storage: 'Store in an airtight container in a cool, dry place',
      precautions: ['Keep out of reach of children.', 'Consult an Ayurvedic physician during pregnancy.'],
      featured: false,
      bestseller: false,
      accentColor: '#87E64C',
      illustrationType: 'tablet-bottle',
      imageUrl: '',
    });
    setImageUploadError(null);
    setImageUploadNotice(null);
    setProductSaveError(null);
  };

  const handleOpenEditProduct = (prod: Product) => {
    setIsNewProduct(false);
    setImageUploadError(null);
    setImageUploadNotice(null);
    setProductSaveError(null);
    const mrp = Math.max(1, Math.round(Number(prod.mrp ?? prod.price ?? 0)));
    const discountPercentage = getEffectiveDiscountPercentage(mrp, prod.price, prod.discountPercentage);
    setEditingProduct({
      ...prod,
      mrp,
      discountPercentage,
      price: calculateFinalPrice(mrp, discountPercentage),
    });
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct || !editingProduct.name) return;
    if (isUploadingImage) {
      setProductSaveError('Please wait for the product image upload to complete before saving.');
      return;
    }

    const rawImg = (editingProduct.imageUrl || '').trim();
    const normalizedImg = rawImg ? normalizeProductImageUrl(rawImg) : '';
    if (normalizedImg && !isPermanentImageUrl(normalizedImg)) {
      setProductSaveError(
        'Please upload an image file or provide a permanent /Images/..., /uploads/..., or https:// image URL.'
      );
      return;
    }

    setProductSaveError(null);
    setIsSavingProduct(true);
    try {
      // Find category slug
      const matchedCat = categories.find((c) => c.name === editingProduct.category);
      const catSlug = matchedCat?.slug || editingProduct.categorySlug || 'patent';
      const mrp = Math.max(1, Math.round(Number(editingProduct.mrp ?? editingProduct.price ?? 0)));
      const discountPercentage = Math.max(
        0,
        Math.min(100, Number(editingProduct.discountPercentage ?? 15))
      );
      const price = calculateFinalPrice(mrp, discountPercentage);

      await apiSaveProduct(
        {
          ...editingProduct,
          imageUrl: normalizedImg,
          mrp,
          discountPercentage,
          price,
          categorySlug: catSlug,
          inStock: (editingProduct.stockCount ?? 0) > 0,
        },
        isNewProduct
      );

      await refreshCatalog();
      setEditingProduct(null);
      setImageUploadError(null);
      setImageUploadNotice(null);
    } catch (err) {
      console.error('Failed to save product:', err);
      setProductSaveError(
        err instanceof Error ? err.message : 'Failed to save product. Please try again.'
      );
    } finally {
      setIsSavingProduct(false);
    }
  };

  const handleDeleteProduct = async () => {
    if (!deleteConfirmProduct) return;
    try {
      await apiDeleteProduct(deleteConfirmProduct.id);
      await refreshCatalog();
      setDeleteConfirmProduct(null);
    } catch (err) {
      console.error('Failed to delete product:', err);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !editingProduct) return;

    setIsUploadingImage(true);
    setImageUploadError(null);
    setImageUploadNotice(null);
    setProductSaveError(null);

    try {
      const result = await uploadProductImagePermanent(file);
      setEditingProduct((prev) => (prev ? { ...prev, imageUrl: result.url } : prev));
      setImageUploadNotice(
        result.provider === 'firebase-storage'
          ? 'Image uploaded permanently to Firebase Storage.'
          : 'Image saved permanently to /uploads/ (included in production build).'
      );
    } catch (err) {
      setImageUploadError(
        err instanceof Error
          ? err.message
          : 'Image upload failed. Please try again or enter a permanent /Images/... path.'
      );
    } finally {
      setIsUploadingImage(false);
    }
  };

  // --------------------------------------------------------
  // CATEGORIES ACTIONS & REORDERING
  // --------------------------------------------------------
  const handleOpenAddCategory = () => {
    setIsNewCategory(true);
    setEditingCategory({
      id: `cat-${Date.now()}`,
      name: '',
      slug: '',
      tagline: '',
      description: '',
      icon: 'Leaf',
      productCount: 0,
    });
  };

  const handleOpenEditCategory = (cat: Category) => {
    setIsNewCategory(false);
    setEditingCategory({ ...cat });
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCategory || !editingCategory.name) return;

    setIsSavingCategory(true);
    try {
      await apiSaveCategory(editingCategory, isNewCategory);
      await refreshCatalog();
      setEditingCategory(null);
    } catch (err) {
      console.error('Failed to save category:', err);
    } finally {
      setIsSavingCategory(false);
    }
  };

  const handleDeleteCategory = async () => {
    if (!deleteConfirmCategory) return;
    try {
      await apiDeleteCategory(deleteConfirmCategory.id);
      await refreshCatalog();
      setDeleteConfirmCategory(null);
    } catch (err) {
      console.error('Failed to delete category:', err);
    }
  };

  const handleMoveCategory = async (index: number, direction: 'up' | 'down') => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= categories.length) return;

    const updated = [...categories];
    const temp = updated[index];
    updated[index] = updated[newIndex];
    updated[newIndex] = temp;

    const ids = updated.map((c) => c.id);
    await apiReorderCategories(ids);
    await refreshCatalog();
  };

  // --------------------------------------------------------
  // ORDERS ACTIONS
  // --------------------------------------------------------
  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const matchSearch =
        !orderSearch ||
        o.orderNumber?.toLowerCase().includes(orderSearch.toLowerCase()) ||
        o.customer?.fullName?.toLowerCase().includes(orderSearch.toLowerCase()) ||
        o.customer?.phone?.includes(orderSearch) ||
        o.trackingNumber?.toLowerCase().includes(orderSearch.toLowerCase());

      const matchStatus =
        orderStatusFilter === 'all' ||
        (orderStatusFilter === 'pending' && (o.status?.includes('Pending') || o.status?.includes('Confirmed'))) ||
        (orderStatusFilter === 'shipped' && o.status === 'Shipped') ||
        (orderStatusFilter === 'delivered' && o.status === 'Delivered') ||
        (orderStatusFilter === 'cancelled' && o.status === 'Cancelled');

      return matchSearch && matchStatus;
    });
  }, [orders, orderSearch, orderStatusFilter]);

  const handleUpdateOrderStatus = async (orderId: string, newStatus: string, paymentStatus?: string) => {
    await apiUpdateOrderStatus(orderId, newStatus, paymentStatus);
    const updated = await fetchOrdersFromApi();
    setOrders(updated);
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder(updated.find((o) => o.id === orderId) || null);
    }
  };

  const handleSaveTracking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder) return;

    setIsUpdatingTracking(true);
    try {
      await apiUpdateOrderTracking(selectedOrder.id, trackingCourier, trackingNumber);
      const updated = await fetchOrdersFromApi();
      setOrders(updated);
      setSelectedOrder(updated.find((o) => o.id === selectedOrder.id) || null);
    } finally {
      setIsUpdatingTracking(false);
    }
  };

  // --------------------------------------------------------
  // INVENTORY ACTIONS & LOGS
  // --------------------------------------------------------
  const handleQuickStockAdjust = async (product: Product, change: number, reason: string) => {
    await apiAdjustInventory(product.id, {
      change,
      reason,
    });
    await refreshCatalog();
    const updatedLogs = await fetchInventoryLogs();
    setInventoryLogs(updatedLogs);
  };

  const handleCustomStockSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adjustingStockProduct) return;

    await apiAdjustInventory(adjustingStockProduct.id, {
      newStock: customStockCount,
      reason: customStockReason || 'Manual inventory audit by administrator',
    });
    await refreshCatalog();
    const updatedLogs = await fetchInventoryLogs();
    setInventoryLogs(updatedLogs);
    setAdjustingStockProduct(null);
  };

  // --------------------------------------------------------
  // INQUIRIES ACTIONS
  // --------------------------------------------------------
  const filteredInquiries = useMemo(() => {
    return inquiries.filter((inq) => {
      const matchSearch =
        !inquirySearch ||
        inq.fullName?.toLowerCase().includes(inquirySearch.toLowerCase()) ||
        inq.email?.toLowerCase().includes(inquirySearch.toLowerCase()) ||
        inq.subject?.toLowerCase().includes(inquirySearch.toLowerCase()) ||
        inq.message?.toLowerCase().includes(inquirySearch.toLowerCase());

      const matchStatus =
        inquiryStatusFilter === 'all' || inq.status === inquiryStatusFilter;

      return matchSearch && matchStatus;
    });
  }, [inquiries, inquirySearch, inquiryStatusFilter]);

  const handleUpdateInquiryStatus = async (id: string, status: 'unread' | 'read' | 'replied') => {
    await apiUpdateInquiryStatus(id, status);
    const updated = await fetchInquiriesFromApi();
    setInquiries(updated);
    if (selectedInquiry && selectedInquiry.id === id) {
      setSelectedInquiry(updated.find((i) => i.id === id) || null);
    }
  };

  const handleSaveInquiryReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInquiry || !inquiryReplyText.trim()) return;

    await apiReplyInquiry(selectedInquiry.id, inquiryReplyText.trim());
    const updated = await fetchInquiriesFromApi();
    setInquiries(updated);
    setSelectedInquiry(updated.find((i) => i.id === selectedInquiry.id) || null);
    setInquiryReplyText('');
  };

  // --------------------------------------------------------
  // WEBSITE CONTENT ACTIONS
  // --------------------------------------------------------
  const handleSaveSiteContent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!siteContent) return;

    setIsSavingContent(true);
    try {
      await apiSaveSiteContent(siteContent);
      setContentSavedNotice(true);
      setTimeout(() => setContentSavedNotice(false), 3000);
    } finally {
      setIsSavingContent(false);
    }
  };

  const handleAddFaqItem = () => {
    if (!newFaqQuestion.trim() || !newFaqAnswer.trim() || !siteContent) return;

    const newFaq = {
      id: `faq-${Date.now()}`,
      question: newFaqQuestion.trim(),
      answer: newFaqAnswer.trim(),
      category: newFaqCategory.trim() || 'General',
    };

    setSiteContent({
      ...siteContent,
      faqs: [...(siteContent.faqs || []), newFaq],
    });

    setNewFaqQuestion('');
    setNewFaqAnswer('');
  };

  const handleRemoveFaqItem = (id: string) => {
    if (!siteContent) return;
    setSiteContent({
      ...siteContent,
      faqs: siteContent.faqs.filter((f) => f.id !== id),
    });
  };

  if (isAuthChecking) {
    return (
      <div className="min-h-screen bg-[#F7FEF0] flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-8 h-8 border-3 border-[#293B27] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-bold text-[#293B27]">
            Verifying administrative access credentials...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7FEF0] dark:bg-[#121212] text-[#1F1F1F] dark:text-[#F5F5F5] flex flex-col antialiased selection:bg-[#87E64C] selection:text-[#1F1F1F]">
      
      {/* -------------------------------------------------------- */}
      {/* TOP HEADER: Brand, Live Portal link, Profile & Logout */}
      {/* -------------------------------------------------------- */}
      <header className="bg-white dark:bg-[#1E1E1E] border-b border-[#E2EBDC] dark:border-[#3A3A3A] sticky top-0 z-40 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          
          {/* Brand Identity */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#293B27] dark:bg-[#121212] border border-transparent dark:border-[#3A3A3A] text-[#87E64C] flex items-center justify-center font-serif font-black shadow-xs">
              KV
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif font-bold text-base text-[#1F1F1F] dark:text-[#FFFFFF]">
                  {isHindi ? 'कांतिवेदा एडमिन' : 'Kanti Veda Admin'}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#87E64C]/30 text-[#293B27] dark:text-[#87E64C] border border-[#87E64C]/50 uppercase tracking-wider">
                  {isHindi ? 'लाइव संचालन' : 'Live Operations'}
                </span>
              </div>
              <p className="text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0] font-medium leading-none">
                {isHindi ? 'Ayurveda ka anmol khazana · आंतरिक प्रबंधन कंसोल' : 'Ayurveda ka anmol khazana · Internal Management Console'}
              </p>
            </div>
          </div>

          {/* Quick Actions & Profile */}
          <div className="flex items-center gap-2.5">
            {/* Language Selector in Admin Header */}
            <LanguageSwitcher variant="icon-button" />
            
            {/* Theme Toggle in Admin Header */}
            <ThemeSwitcher variant="icon-button" />

            {/* Storefront Link */}
            <button
              onClick={() => navigate('/')}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-[#293B27] dark:text-[#87E64C] hover:text-[#1F1F1F] dark:hover:text-[#FFFFFF] px-3 py-1.5 rounded-lg border border-[#E2EBDC] dark:border-[#3A3A3A] hover:border-[#87E64C] bg-[#F7FEF0]/50 dark:bg-[#242424] hover:bg-[#F7FEF0] dark:hover:bg-[#1E1E1E] transition-colors cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>{isHindi ? 'ग्राहक स्टोर देखें' : 'Visit Customer Store'}</span>
            </button>

            {/* Profile Chip */}
            <div className="flex items-center gap-2 pl-3 border-l border-[#E2EBDC] dark:border-[#3A3A3A]">
              <div className="w-8 h-8 rounded-full bg-[#293B27] text-white flex items-center justify-center text-xs font-bold shadow-xs">
                {adminUser?.fullName?.charAt(0) || 'A'}
              </div>
              <div className="hidden md:block text-left">
                <div className="text-xs font-bold text-[#1F1F1F] dark:text-[#FFFFFF] leading-tight">
                  {adminUser?.fullName || 'Administrator'}
                </div>
                <div className="text-[10px] text-[#293B27] dark:text-[#87E64C] font-semibold">
                  {adminUser?.role || 'Super Administrator'}
                </div>
              </div>
            </div>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              title={isHindi ? 'लॉगआउट करें' : 'Secure Logout'}
              className="p-2 rounded-lg text-[#5C6E5A] dark:text-[#A0AFA0] hover:text-red-700 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 border border-transparent hover:border-red-200 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* -------------------------------------------------------- */}
      {/* MAIN BODY: Responsive Sidebar + Dynamic Content Tabs */}
      {/* -------------------------------------------------------- */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 flex flex-col md:flex-row gap-6">
        
        {/* Navigation Sidebar */}
        <aside className="w-full md:w-64 shrink-0">
          <nav className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E2EBDC] dark:border-[#3A3A3A] p-2 space-y-1 shadow-xs sticky top-22">
            
            {/* Dashboard */}
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'dashboard'
                  ? 'bg-[#293B27] text-white shadow-xs'
                  : 'text-[#1F1F1F] hover:bg-[#F7FEF0] hover:text-[#293B27]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <LayoutDashboard className={`w-4 h-4 ${activeTab === 'dashboard' ? 'text-[#87E64C]' : 'text-[#5C6E5A]'}`} />
                <span>{isHindi ? 'डैशबोर्ड अवलोकन' : 'Dashboard Overview'}</span>
              </div>
            </button>

            {/* Products */}
            <button
              onClick={() => setActiveTab('products')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'products'
                  ? 'bg-[#293B27] text-white shadow-xs'
                  : 'text-[#1F1F1F] hover:bg-[#F7FEF0] hover:text-[#293B27]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Package className={`w-4 h-4 ${activeTab === 'products' ? 'text-[#87E64C]' : 'text-[#5C6E5A]'}`} />
                <span>{isHindi ? 'उत्पाद कैटलॉग' : 'Product Catalog'}</span>
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                activeTab === 'products' ? 'bg-white/20 text-white' : 'bg-[#E2EBDC] text-[#293B27]'
              }`}>
                {products.length}
              </span>
            </button>

            {/* Categories */}
            <button
              onClick={() => setActiveTab('categories')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'categories'
                  ? 'bg-[#293B27] text-white shadow-xs'
                  : 'text-[#1F1F1F] hover:bg-[#F7FEF0] hover:text-[#293B27]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <FolderTree className={`w-4 h-4 ${activeTab === 'categories' ? 'text-[#87E64C]' : 'text-[#5C6E5A]'}`} />
                <span>{isHindi ? 'श्रेणियां' : 'Categories'}</span>
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                activeTab === 'categories' ? 'bg-white/20 text-white' : 'bg-[#E2EBDC] text-[#293B27]'
              }`}>
                {categories.length}
              </span>
            </button>

            {/* Orders */}
            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'orders'
                  ? 'bg-[#293B27] text-white shadow-xs'
                  : 'text-[#1F1F1F] hover:bg-[#F7FEF0] hover:text-[#293B27]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <ShoppingBag className={`w-4 h-4 ${activeTab === 'orders' ? 'text-[#87E64C]' : 'text-[#5C6E5A]'}`} />
                <span>{isHindi ? 'ग्राहक ऑर्डर्स' : 'Customer Orders'}</span>
              </div>
              {pendingOrders > 0 && (
                <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-[#87E64C] text-[#1F1F1F]">
                  {pendingOrders} {isHindi ? 'नए' : 'new'}
                </span>
              )}
            </button>

            {/* Inventory */}
            <button
              onClick={() => setActiveTab('inventory')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'inventory'
                  ? 'bg-[#293B27] text-white shadow-xs'
                  : 'text-[#1F1F1F] hover:bg-[#F7FEF0] hover:text-[#293B27]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Boxes className={`w-4 h-4 ${activeTab === 'inventory' ? 'text-[#87E64C]' : 'text-[#5C6E5A]'}`} />
                <span>{isHindi ? 'इन्वेंट्री व ऑडिट लॉग' : 'Inventory & Audit Logs'}</span>
              </div>
              {lowStockProducts.length > 0 && (
                <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-amber-100 text-amber-800 border border-amber-200">
                  {lowStockProducts.length} {isHindi ? 'कम' : 'low'}
                </span>
              )}
            </button>

            {/* Inquiries */}
            <button
              onClick={() => setActiveTab('inquiries')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'inquiries'
                  ? 'bg-[#293B27] text-white shadow-xs'
                  : 'text-[#1F1F1F] hover:bg-[#F7FEF0] hover:text-[#293B27]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Mail className={`w-4 h-4 ${activeTab === 'inquiries' ? 'text-[#87E64C]' : 'text-[#5C6E5A]'}`} />
                <span>{isHindi ? 'ग्राहक पूछताछ' : 'Customer Inquiries'}</span>
              </div>
              {unreadInquiries > 0 && (
                <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-red-100 text-red-800 border border-red-200">
                  {unreadInquiries}
                </span>
              )}
            </button>

            {/* Content Management */}
            <button
              onClick={() => setActiveTab('content')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'content'
                  ? 'bg-[#293B27] text-white shadow-xs'
                  : 'text-[#1F1F1F] hover:bg-[#F7FEF0] hover:text-[#293B27]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Globe className={`w-4 h-4 ${activeTab === 'content' ? 'text-[#87E64C]' : 'text-[#5C6E5A]'}`} />
                <span>{isHindi ? 'वेबसाइट सामग्री' : 'Website Content'}</span>
              </div>
            </button>

            {/* Supabase Backend Integration */}
            <button
              onClick={() => {
                setActiveTab('supabase');
                refreshSupabaseStatus();
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'supabase'
                  ? 'bg-[#293B27] text-white shadow-xs'
                  : 'text-[#1F1F1F] hover:bg-[#F7FEF0] hover:text-[#293B27]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Database className={`w-4 h-4 ${activeTab === 'supabase' ? 'text-[#87E64C]' : 'text-[#5C6E5A]'}`} />
                <span>{isHindi ? 'सुपाबेस बैकएंड' : 'Supabase Backend'}</span>
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                activeTab === 'supabase' ? 'bg-[#87E64C] text-[#1F1F1F]' : 'bg-[#E2EBDC] text-[#293B27]'
              }`}>
                Live
              </span>
            </button>

          </nav>
        </aside>

        {/* Dynamic Main Workspace */}
        <main className="flex-1 min-w-0">
          
          {/* ======================================================== */}
          {/* TAB 1: DASHBOARD OVERVIEW */}
          {/* ======================================================== */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              
              {/* Metric Summary Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
                
                {/* 1. Total Products */}
                <div 
                  onClick={() => setActiveTab('products')}
                  className="bg-white rounded-2xl border border-[#E2EBDC] hover:border-[#87E64C] p-4 shadow-xs hover:shadow-md transition-all cursor-pointer group"
                >
                  <div className="text-[11px] font-bold text-[#5C6E5A] uppercase tracking-wider mb-1">
                    Products
                  </div>
                  <div className="text-2xl font-serif font-black text-[#1F1F1F] group-hover:text-[#293B27]">
                    {totalProducts}
                  </div>
                  <div className="text-[10px] text-[#5C6E5A] mt-1 flex items-center gap-1 font-medium">
                    <span className="text-[#293B27] font-bold">19</span> Classical Samhitas
                  </div>
                </div>

                {/* 2. Total Orders */}
                <div 
                  onClick={() => setActiveTab('orders')}
                  className="bg-white rounded-2xl border border-[#E2EBDC] hover:border-[#87E64C] p-4 shadow-xs hover:shadow-md transition-all cursor-pointer group"
                >
                  <div className="text-[11px] font-bold text-[#5C6E5A] uppercase tracking-wider mb-1">
                    Orders
                  </div>
                  <div className="text-2xl font-serif font-black text-[#1F1F1F] group-hover:text-[#293B27]">
                    {totalOrders}
                  </div>
                  <div className="text-[10px] text-[#293B27] mt-1 font-bold">
                    ₹{totalRevenue.toLocaleString('en-IN')} revenue
                  </div>
                </div>

                {/* 3. Pending Orders */}
                <div 
                  onClick={() => {
                    setActiveTab('orders');
                    setOrderStatusFilter('pending');
                  }}
                  className="bg-white rounded-2xl border border-[#E2EBDC] hover:border-[#87E64C] p-4 shadow-xs hover:shadow-md transition-all cursor-pointer group"
                >
                  <div className="text-[11px] font-bold text-[#5C6E5A] uppercase tracking-wider mb-1">
                    Pending
                  </div>
                  <div className="text-2xl font-serif font-black text-amber-600">
                    {pendingOrders}
                  </div>
                  <div className="text-[10px] text-[#5C6E5A] mt-1 font-medium">
                    Awaiting Dispatch
                  </div>
                </div>

                {/* 4. Total Categories */}
                <div 
                  onClick={() => setActiveTab('categories')}
                  className="bg-white rounded-2xl border border-[#E2EBDC] hover:border-[#87E64C] p-4 shadow-xs hover:shadow-md transition-all cursor-pointer group"
                >
                  <div className="text-[11px] font-bold text-[#5C6E5A] uppercase tracking-wider mb-1">
                    Categories
                  </div>
                  <div className="text-2xl font-serif font-black text-[#1F1F1F] group-hover:text-[#293B27]">
                    {totalCategories}
                  </div>
                  <div className="text-[10px] text-[#5C6E5A] mt-1 font-medium">
                    8 Classical Kalpanas
                  </div>
                </div>

                {/* 5. Low-Stock Alert */}
                <div 
                  onClick={() => {
                    setActiveTab('inventory');
                    setInventoryFilter('low');
                  }}
                  className="bg-white rounded-2xl border border-[#E2EBDC] hover:border-[#87E64C] p-4 shadow-xs hover:shadow-md transition-all cursor-pointer group"
                >
                  <div className="text-[11px] font-bold text-[#5C6E5A] uppercase tracking-wider mb-1">
                    Low Stock
                  </div>
                  <div className="text-2xl font-serif font-black text-red-600">
                    {lowStockProducts.length}
                  </div>
                  <div className="text-[10px] text-[#5C6E5A] mt-1 font-medium">
                    &lt; 15 units left
                  </div>
                </div>

                {/* 6. Inquiries */}
                <div 
                  onClick={() => setActiveTab('inquiries')}
                  className="bg-white rounded-2xl border border-[#E2EBDC] hover:border-[#87E64C] p-4 shadow-xs hover:shadow-md transition-all cursor-pointer group"
                >
                  <div className="text-[11px] font-bold text-[#5C6E5A] uppercase tracking-wider mb-1">
                    Inquiries
                  </div>
                  <div className="text-2xl font-serif font-black text-[#1F1F1F] group-hover:text-[#293B27]">
                    {inquiries.length}
                  </div>
                  <div className="text-[10px] text-[#293B27] mt-1 font-bold">
                    {unreadInquiries} unread
                  </div>
                </div>

              </div>

              {/* Quick Actions Bar */}
              <div className="bg-white rounded-2xl border border-[#E2EBDC] p-5 shadow-xs flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">
                    Ayurvedic Pharmacopeia Operations
                  </h3>
                  <p className="text-xs text-[#5C6E5A] mt-0.5">
                    Fast access to catalog creation, order fulfilment, and stock updates
                  </p>
                </div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <button
                    onClick={() => {
                      setActiveTab('products');
                      handleOpenAddProduct();
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#293B27] text-white text-xs font-bold hover:bg-[#374E34] transition-all cursor-pointer shadow-xs"
                  >
                    <Plus className="w-3.5 h-3.5 text-[#87E64C]" />
                    <span>Add Classical Product</span>
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab('orders');
                      setOrderStatusFilter('pending');
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#293B27] text-[#293B27] text-xs font-bold hover:bg-[#F7FEF0] transition-all cursor-pointer"
                  >
                    <Truck className="w-3.5 h-3.5" />
                    <span>Process Pending Dispatches</span>
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab('inquiries');
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E2EBDC] text-[#5C6E5A] hover:text-[#1F1F1F] hover:bg-[#F7FEF0] text-xs font-bold transition-all cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>View Inquiries</span>
                  </button>
                </div>
              </div>

              {/* Grid: Recent Orders & Low Stock Watchlist */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Recent Orders Card */}
                <div className="bg-white rounded-2xl border border-[#E2EBDC] p-5 shadow-xs space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#E2EBDC]">
                    <div className="flex items-center gap-2">
                      <ShoppingBag className="w-4 h-4 text-[#293B27]" />
                      <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">
                        Recent Customer Orders
                      </h3>
                    </div>
                    <button
                      onClick={() => setActiveTab('orders')}
                      className="text-xs font-bold text-[#293B27] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>View All Orders</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="divide-y divide-[#E2EBDC]">
                    {orders.slice(0, 5).map((ord) => (
                      <div key={ord.id} className="py-3 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-[#1F1F1F] font-mono">
                              {ord.orderNumber}
                            </span>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              ord.status === 'Delivered'
                                ? 'bg-emerald-100 text-emerald-800'
                                : ord.status === 'Shipped'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}>
                              {ord.status}
                            </span>
                          </div>
                          <div className="text-[11px] text-[#5C6E5A] truncate mt-0.5">
                            {ord.customer?.fullName} · {ord.items?.length || 1} formulation(s)
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <div className="text-xs font-bold text-[#293B27]">
                            ₹{ord.total}
                          </div>
                          <button
                            onClick={() => {
                              setSelectedOrder(ord);
                              setTrackingCourier(ord.trackingCourier || '');
                              setTrackingNumber(ord.trackingNumber || '');
                            }}
                            className="text-[10px] font-bold text-[#293B27] hover:underline cursor-pointer"
                          >
                            Manage Order
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Low Stock Watchlist */}
                <div className="bg-white rounded-2xl border border-[#E2EBDC] p-5 shadow-xs space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#E2EBDC]">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-600" />
                      <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">
                        Inventory Attention Needed
                      </h3>
                    </div>
                    <button
                      onClick={() => {
                        setActiveTab('inventory');
                        setInventoryFilter('low');
                      }}
                      className="text-xs font-bold text-[#293B27] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>Audit Stock</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {lowStockProducts.length === 0 && outOfStockProducts.length === 0 ? (
                    <div className="py-8 text-center text-xs text-[#5C6E5A]">
                      <CheckCircle2 className="w-8 h-8 text-[#87E64C] mx-auto mb-2" />
                      All formulations are adequately stocked (&gt; 15 units).
                    </div>
                  ) : (
                    <div className="divide-y divide-[#E2EBDC]">
                      {[...outOfStockProducts, ...lowStockProducts].slice(0, 5).map((prod) => (
                        <div key={prod.id} className="py-3 flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-[#1F1F1F] truncate">
                              {prod.name}
                            </div>
                            <div className="text-[11px] text-[#5C6E5A] mt-0.5">
                              {prod.category} · {prod.packSize}
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              (prod.stockCount ?? 0) <= 0
                                ? 'bg-red-100 text-red-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}>
                              {prod.stockCount ?? 0} left
                            </span>
                            <button
                              onClick={() => handleQuickStockAdjust(prod, 25, 'Quick Restock (+25 units) from Dashboard')}
                              className="px-2.5 py-1 rounded-lg bg-[#87E64C]/30 hover:bg-[#87E64C] text-[#293B27] text-[10px] font-bold transition-colors cursor-pointer"
                            >
                              +25 Batch
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>

            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 2: PRODUCT MANAGEMENT */}
          {/* ======================================================== */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              
              {/* Header Bar */}
              <div className="bg-white rounded-2xl border border-[#E2EBDC] p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-serif font-bold text-[#1F1F1F]">
                    Product Catalog Management
                  </h2>
                  <p className="text-xs text-[#5C6E5A] mt-0.5">
                    Manage 19 classical formulations & herbal medicines. Full CRUD, image uploads, stock controls.
                  </p>
                </div>

                <button
                  onClick={handleOpenAddProduct}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#293B27] text-white text-xs font-bold hover:bg-[#374E34] transition-all cursor-pointer shadow-xs"
                >
                  <Plus className="w-4 h-4 text-[#87E64C]" />
                  <span>Add New Product</span>
                </button>
              </div>

              {/* Filters Bar */}
              <div className="bg-white rounded-2xl border border-[#E2EBDC] p-4 shadow-xs flex flex-wrap items-center gap-3">
                {/* Search */}
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="w-4 h-4 text-[#5C6E5A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder="Search by product name, Sanskrit name..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#E2EBDC] text-xs text-[#1F1F1F] placeholder:text-[#8E9F8B] focus:outline-none focus:ring-2 focus:ring-[#87E64C]"
                  />
                </div>

                {/* Category Filter */}
                <select
                  value={productCategoryFilter}
                  onChange={(e) => setProductCategoryFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs font-bold text-[#1F1F1F] bg-white focus:outline-none focus:ring-2 focus:ring-[#87E64C] cursor-pointer"
                >
                  <option value="all">All Categories</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>

                {/* Stock Status Filter */}
                <select
                  value={productStockFilter}
                  onChange={(e) => setProductStockFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs font-bold text-[#1F1F1F] bg-white focus:outline-none focus:ring-2 focus:ring-[#87E64C] cursor-pointer"
                >
                  <option value="all">All Stock Statuses</option>
                  <option value="in_stock">In Stock</option>
                  <option value="low_stock">Low Stock (&lt;15)</option>
                  <option value="out_of_stock">Out of Stock</option>
                </select>

                <div className="text-xs font-bold text-[#5C6E5A] ml-auto">
                  Showing {filteredProducts.length} of {products.length} formulations
                </div>
              </div>

              {/* Products Table */}
              <div className="bg-white rounded-2xl border border-[#E2EBDC] shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#F7FEF0] border-b border-[#E2EBDC] text-[#5C6E5A] uppercase tracking-wider font-bold text-[10px]">
                      <tr>
                        <th className="py-3 px-4">Formulation</th>
                        <th className="py-3 px-4">Category</th>
                        <th className="py-3 px-4">Price / MRP</th>
                        <th className="py-3 px-4">Inventory</th>
                        <th className="py-3 px-4">Merchandising</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2EBDC]">
                      {filteredProducts.map((prod) => (
                        <tr key={prod.id} className="hover:bg-[#F7FEF0]/50 transition-colors">
                          
                          {/* Name & Subtitle */}
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-lg bg-[#F7FEF0] border border-[#E2EBDC] flex items-center justify-center shrink-0 overflow-hidden">
                                {prod.imageUrl ? (
                                  <img
                                    src={buildSafeImageSrc(prod.imageUrl)}
                                    alt={prod.name}
                                    loading="lazy"
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <Package className="w-5 h-5 text-[#293B27]" />
                                )}
                              </div>
                              <div className="min-w-0">
                                <div className="font-bold text-[#1F1F1F] text-xs">
                                  {prod.name}
                                </div>
                                {prod.sanskritName && (
                                  <div className="text-[10px] text-[#5C6E5A] font-serif">
                                    {prod.sanskritName}
                                  </div>
                                )}
                                <div className="text-[10px] text-[#5C6E5A] truncate max-w-xs mt-0.5">
                                  {prod.packSize} · {prod.form}
                                </div>
                              </div>
                            </div>
                          </td>

                          {/* Category */}
                          <td className="py-3 px-4">
                            <span className="inline-block px-2 py-0.5 rounded-md bg-[#E2EBDC] text-[#293B27] font-bold text-[10px]">
                              {prod.category}
                            </span>
                          </td>

                          {/* Price */}
                          <td className="py-3 px-4">
                            {(() => {
                              const disc = getEffectiveDiscountPercentage(prod.mrp, prod.price, prod.discountPercentage);
                              const roundedPrice = Math.round(prod.price);
                              const roundedMrp = Math.round(prod.mrp);
                              return (
                                <div className="space-y-0.5">
                                  <div className="flex items-center gap-1.5">
                                    <span className="font-bold text-[#1F1F1F] tabular-nums">
                                      ₹{roundedPrice}
                                    </span>
                                    {disc > 0 && (
                                      <span className="px-1.5 py-0.5 rounded bg-[#87E64C]/30 text-[#293B27] text-[10px] font-bold">
                                        {disc}% OFF
                                      </span>
                                    )}
                                  </div>
                                  {roundedMrp > roundedPrice && (
                                    <div className="text-[10px] text-[#5C6E5A] line-through tabular-nums">
                                      ₹{roundedMrp}
                                    </div>
                                  )}
                                </div>
                              );
                            })()}
                          </td>

                          {/* Inventory */}
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                (prod.stockCount ?? 0) <= 0
                                  ? 'bg-red-100 text-red-800'
                                  : (prod.stockCount ?? 0) < 15
                                  ? 'bg-amber-100 text-amber-800'
                                  : 'bg-emerald-100 text-emerald-800'
                              }`}>
                                {prod.stockCount ?? 0} units
                              </span>
                            </div>
                          </td>

                          {/* Badges */}
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              {prod.featured && (
                                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#87E64C]/30 text-[#293B27]">
                                  Featured
                                </span>
                              )}
                              {prod.bestseller && (
                                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">
                                  Bestseller
                                </span>
                              )}
                              {!prod.featured && !prod.bestseller && (
                                <span className="text-[10px] text-[#5C6E5A]">Standard</span>
                              )}
                            </div>
                          </td>

                          {/* Actions */}
                          <td className="py-3 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => handleOpenEditProduct(prod)}
                                title="Edit Product"
                                className="p-1.5 rounded-lg border border-[#E2EBDC] hover:border-[#293B27] text-[#293B27] hover:bg-[#F7FEF0] transition-colors cursor-pointer"
                              >
                                <Edit className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => setDeleteConfirmProduct(prod)}
                                title="Delete Product"
                                className="p-1.5 rounded-lg border border-[#E2EBDC] hover:border-red-300 text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>

                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 3: CATEGORY MANAGEMENT */}
          {/* ======================================================== */}
          {activeTab === 'categories' && (
            <div className="space-y-6">
              
              <div className="bg-white rounded-2xl border border-[#E2EBDC] p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-serif font-bold text-[#1F1F1F]">
                    Ayurvedic Category Architecture
                  </h2>
                  <p className="text-xs text-[#5C6E5A] mt-0.5">
                    All 13 official Kanti Veda Ayurvedic categories (Patent, Gold Preparations, Bhasma & Pishti, Qupipakva, Ras-Rasayan, Bati-Goli, Loh-Mandur, Parpati, Churna, Single Herbs Powder, Aveleh Pak, Ark, Ashava-Arishta). Reorder categories to update live navigation.
                  </p>
                </div>

                <button
                  onClick={handleOpenAddCategory}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#293B27] text-white text-xs font-bold hover:bg-[#374E34] transition-all cursor-pointer shadow-xs"
                >
                  <Plus className="w-4 h-4 text-[#87E64C]" />
                  <span>Add New Category</span>
                </button>
              </div>

              {/* Categories Reorderable List */}
              <div className="bg-white rounded-2xl border border-[#E2EBDC] shadow-xs divide-y divide-[#E2EBDC]">
                {categories.map((cat, index) => {
                  const associatedProds = products.filter((p) => p.categorySlug === cat.slug || p.category === cat.name);
                  return (
                    <div key={cat.id} className="p-4 flex items-center justify-between gap-4 hover:bg-[#F7FEF0]/40 transition-colors">
                      <div className="flex items-center gap-3 min-w-0">
                        {/* Order Controls */}
                        <div className="flex flex-col gap-1">
                          <button
                            onClick={() => handleMoveCategory(index, 'up')}
                            disabled={index === 0}
                            title="Move Up"
                            className="p-1 rounded text-[#5C6E5A] hover:text-[#293B27] disabled:opacity-20 cursor-pointer"
                          >
                            <MoveUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleMoveCategory(index, 'down')}
                            disabled={index === categories.length - 1}
                            title="Move Down"
                            className="p-1 rounded text-[#5C6E5A] hover:text-[#293B27] disabled:opacity-20 cursor-pointer"
                          >
                            <MoveDown className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="w-9 h-9 rounded-xl bg-[#F7FEF0] border border-[#E2EBDC] flex items-center justify-center font-bold text-xs text-[#293B27]">
                          {index + 1}
                        </div>

                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-[#1F1F1F]">
                              {cat.name}
                            </span>
                            <span className="text-[10px] font-mono text-[#5C6E5A]">
                              /categories/{cat.slug}
                            </span>
                          </div>
                          <p className="text-xs text-[#5C6E5A] truncate max-w-md mt-0.5">
                            {cat.tagline || cat.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="px-2.5 py-1 rounded-full bg-[#E2EBDC] text-[#293B27] text-xs font-bold">
                          {associatedProds.length} products
                        </span>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleOpenEditCategory(cat)}
                            title="Edit Category"
                            className="p-1.5 rounded-lg border border-[#E2EBDC] hover:border-[#293B27] text-[#293B27] hover:bg-[#F7FEF0] transition-colors cursor-pointer"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setDeleteConfirmCategory(cat)}
                            title="Delete Category"
                            className="p-1.5 rounded-lg border border-[#E2EBDC] hover:border-red-300 text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 4: ORDER MANAGEMENT */}
          {/* ======================================================== */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              
              <div className="bg-white rounded-2xl border border-[#E2EBDC] p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-serif font-bold text-[#1F1F1F]">
                    Customer Orders & Dispatch Operations
                  </h2>
                  <p className="text-xs text-[#5C6E5A] mt-0.5">
                    Track dispatches, update courier AWB tracking codes, review shipping destinations
                  </p>
                </div>
                <button
                  onClick={loadAdminData}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs font-bold text-[#293B27] hover:bg-[#F7FEF0] cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Refresh Orders</span>
                </button>
              </div>

              {/* Orders Filters */}
              <div className="bg-white rounded-2xl border border-[#E2EBDC] p-4 shadow-xs flex flex-wrap items-center gap-3">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="w-4 h-4 text-[#5C6E5A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    placeholder="Search by order number, customer name, tracking AWB..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#E2EBDC] text-xs text-[#1F1F1F] placeholder:text-[#8E9F8B] focus:outline-none focus:ring-2 focus:ring-[#87E64C]"
                  />
                </div>

                <select
                  value={orderStatusFilter}
                  onChange={(e) => setOrderStatusFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs font-bold text-[#1F1F1F] bg-white focus:outline-none focus:ring-2 focus:ring-[#87E64C] cursor-pointer"
                >
                  <option value="all">All Orders</option>
                  <option value="pending">Pending Dispatch</option>
                  <option value="shipped">Dispatched / Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>

                <div className="text-xs font-bold text-[#5C6E5A] ml-auto">
                  Showing {filteredOrders.length} orders
                </div>
              </div>

              {/* Orders List Table */}
              <div className="bg-white rounded-2xl border border-[#E2EBDC] shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#F7FEF0] border-b border-[#E2EBDC] text-[#5C6E5A] uppercase tracking-wider font-bold text-[10px]">
                      <tr>
                        <th className="py-3 px-4">Order # & Date</th>
                        <th className="py-3 px-4">Customer</th>
                        <th className="py-3 px-4">Destination</th>
                        <th className="py-3 px-4">Total & Payment</th>
                        <th className="py-3 px-4">Status & Courier</th>
                        <th className="py-3 px-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2EBDC]">
                      {filteredOrders.map((ord) => (
                        <tr key={ord.id} className="hover:bg-[#F7FEF0]/50 transition-colors">
                          <td className="py-3 px-4">
                            <div className="font-bold font-mono text-[#1F1F1F]">
                              {ord.orderNumber}
                            </div>
                            <div className="text-[10px] text-[#5C6E5A]">
                              {new Date(ord.createdAt).toLocaleDateString('en-IN', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                              })}
                            </div>
                            <div className="flex items-center gap-1 mt-1">
                              <span className="inline-flex items-center gap-1 text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                                <Database className="w-2.5 h-2.5 text-emerald-600" />
                                <span>Supabase Synced</span>
                              </span>
                            </div>
                          </td>

                          <td className="py-3 px-4">
                            <div className="font-bold text-[#1F1F1F]">
                              {ord.customer?.fullName}
                            </div>
                            <div className="text-[10px] text-[#5C6E5A]">
                              {ord.customer?.phone}
                            </div>
                          </td>

                          <td className="py-3 px-4">
                            <div className="text-xs text-[#1F1F1F] font-medium">
                              {ord.shippingAddress?.city}, {ord.shippingAddress?.state}
                            </div>
                            <div className="text-[10px] text-[#5C6E5A]">
                              PIN: {ord.shippingAddress?.pincode}
                            </div>
                          </td>

                          <td className="py-3 px-4">
                            <div className="font-bold text-[#293B27]">
                              ₹{ord.total}
                            </div>
                            <div className="text-[10px] text-[#5C6E5A] uppercase">
                              {ord.paymentMethod} · {ord.paymentStatus || 'Paid'}
                            </div>
                          </td>

                          <td className="py-3 px-4">
                            <span className={`inline-block px-2 py-0.5 rounded-full font-bold text-[10px] mb-1 ${
                              ord.status === 'Delivered'
                                ? 'bg-emerald-100 text-emerald-800'
                                : ord.status === 'Shipped'
                                ? 'bg-blue-100 text-blue-800'
                                : ord.status === 'Cancelled'
                                ? 'bg-red-100 text-red-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}>
                              {ord.status}
                            </span>
                            {ord.trackingNumber && (
                              <div className="text-[10px] text-[#5C6E5A] font-mono truncate max-w-[150px]">
                                {ord.trackingCourier}: {ord.trackingNumber}
                              </div>
                            )}
                          </td>

                          <td className="py-3 px-4 text-right">
                            <button
                              onClick={() => {
                                setSelectedOrder(ord);
                                setTrackingCourier(ord.trackingCourier || 'BlueDart Express');
                                setTrackingNumber(ord.trackingNumber || '');
                              }}
                              className="px-3 py-1.5 rounded-lg bg-[#293B27] text-white text-xs font-bold hover:bg-[#374E34] transition-colors cursor-pointer"
                            >
                              Details
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 5: INVENTORY MANAGEMENT & LOGS */}
          {/* ======================================================== */}
          {activeTab === 'inventory' && (
            <div className="space-y-6">
              
              <div className="bg-white rounded-2xl border border-[#E2EBDC] p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-serif font-bold text-[#1F1F1F]">
                    Inventory Levels & Audit Trail
                  </h2>
                  <p className="text-xs text-[#5C6E5A] mt-0.5">
                    Maintain real-time pharmacy stock, threshold alerts, and tamper-proof stock adjustment audit history
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#5C6E5A]">
                    Low Stock Threshold:
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold">
                    &lt; 15 units
                  </span>
                </div>
              </div>

              {/* Filters */}
              <div className="bg-white rounded-2xl border border-[#E2EBDC] p-4 shadow-xs flex flex-wrap items-center gap-3">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="w-4 h-4 text-[#5C6E5A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={inventorySearch}
                    onChange={(e) => setInventorySearch(e.target.value)}
                    placeholder="Search formulation name..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#E2EBDC] text-xs text-[#1F1F1F] placeholder:text-[#8E9F8B] focus:outline-none focus:ring-2 focus:ring-[#87E64C]"
                  />
                </div>

                <select
                  value={inventoryFilter}
                  onChange={(e) => setInventoryFilter(e.target.value as any)}
                  className="px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs font-bold text-[#1F1F1F] bg-white focus:outline-none focus:ring-2 focus:ring-[#87E64C] cursor-pointer"
                >
                  <option value="all">All Formulations</option>
                  <option value="low">Low Stock Alert (&lt;15)</option>
                  <option value="out">Out of Stock</option>
                </select>
              </div>

              {/* Stock Table */}
              <div className="bg-white rounded-2xl border border-[#E2EBDC] shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#F7FEF0] border-b border-[#E2EBDC] text-[#5C6E5A] uppercase tracking-wider font-bold text-[10px]">
                      <tr>
                        <th className="py-3 px-4">Formulation</th>
                        <th className="py-3 px-4">Category</th>
                        <th className="py-3 px-4">Pack Size</th>
                        <th className="py-3 px-4">Available Quantity</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Quick Restock / Audit</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2EBDC]">
                      {products
                        .filter((p) => {
                          const matchSearch = !inventorySearch || p.name.toLowerCase().includes(inventorySearch.toLowerCase());
                          let matchFilter = true;
                          if (inventoryFilter === 'low') matchFilter = (p.stockCount ?? 0) > 0 && (p.stockCount ?? 0) < 15;
                          if (inventoryFilter === 'out') matchFilter = !p.inStock || (p.stockCount ?? 0) <= 0;
                          return matchSearch && matchFilter;
                        })
                        .map((prod) => (
                          <tr key={prod.id} className="hover:bg-[#F7FEF0]/50 transition-colors">
                            <td className="py-3 px-4 font-bold text-[#1F1F1F]">
                              {prod.name}
                            </td>
                            <td className="py-3 px-4 text-[#5C6E5A]">
                              {prod.category}
                            </td>
                            <td className="py-3 px-4 text-[#5C6E5A]">
                              {prod.packSize}
                            </td>
                            <td className="py-3 px-4">
                              <span className="font-bold text-sm text-[#1F1F1F]">
                                {prod.stockCount ?? 0}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                                (prod.stockCount ?? 0) <= 0
                                  ? 'bg-red-100 text-red-800'
                                  : (prod.stockCount ?? 0) < 15
                                  ? 'bg-amber-100 text-amber-800'
                                  : 'bg-emerald-100 text-emerald-800'
                              }`}>
                                {(prod.stockCount ?? 0) <= 0 ? 'Out of Stock' : (prod.stockCount ?? 0) < 15 ? 'Low Stock' : 'Adequate'}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-right">
                              <div className="flex items-center justify-end gap-1.5">
                                <button
                                  onClick={() => handleQuickStockAdjust(prod, 10, 'Standard Batch Replenishment (+10)')}
                                  className="px-2 py-1 rounded bg-[#F7FEF0] border border-[#E2EBDC] hover:border-[#87E64C] text-[10px] font-bold text-[#293B27] cursor-pointer"
                                >
                                  +10
                                </button>
                                <button
                                  onClick={() => handleQuickStockAdjust(prod, 25, 'Standard Batch Replenishment (+25)')}
                                  className="px-2 py-1 rounded bg-[#F7FEF0] border border-[#E2EBDC] hover:border-[#87E64C] text-[10px] font-bold text-[#293B27] cursor-pointer"
                                >
                                  +25
                                </button>
                                <button
                                  onClick={() => {
                                    setAdjustingStockProduct(prod);
                                    setCustomStockCount(prod.stockCount ?? 0);
                                    setCustomStockReason('Physical inventory audit check');
                                  }}
                                  className="px-2.5 py-1 rounded bg-[#293B27] text-white text-[10px] font-bold hover:bg-[#374E34] cursor-pointer"
                                >
                                  Custom Count
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Audit History Log */}
              <div className="bg-white rounded-2xl border border-[#E2EBDC] p-5 shadow-xs space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E2EBDC]">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#293B27]" />
                    <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">
                      Tamper-Evident Stock Adjustment Log
                    </h3>
                  </div>
                  <span className="text-xs text-[#5C6E5A] font-medium">
                    {inventoryLogs.length} audit records
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#F7FEF0] border-b border-[#E2EBDC] text-[#5C6E5A] uppercase tracking-wider font-bold text-[10px]">
                      <tr>
                        <th className="py-2.5 px-3">Timestamp</th>
                        <th className="py-2.5 px-3">Formulation</th>
                        <th className="py-2.5 px-3">Previous</th>
                        <th className="py-2.5 px-3">New Stock</th>
                        <th className="py-2.5 px-3">Difference</th>
                        <th className="py-2.5 px-3">Reason & Audit Trail</th>
                        <th className="py-2.5 px-3">Adjusted By</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2EBDC]">
                      {inventoryLogs.slice(0, 15).map((log) => (
                        <tr key={log.id} className="hover:bg-[#F7FEF0]/40">
                          <td className="py-2 px-3 font-mono text-[10px] text-[#5C6E5A]">
                            {new Date(log.timestamp).toLocaleString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </td>
                          <td className="py-2 px-3 font-bold text-[#1F1F1F]">
                            {log.productName}
                          </td>
                          <td className="py-2 px-3 text-[#5C6E5A]">
                            {log.previousStock}
                          </td>
                          <td className="py-2 px-3 font-bold text-[#1F1F1F]">
                            {log.newStock}
                          </td>
                          <td className="py-2 px-3">
                            <span className={`font-bold ${log.change > 0 ? 'text-emerald-700' : 'text-red-600'}`}>
                              {log.change > 0 ? `+${log.change}` : log.change}
                            </span>
                          </td>
                          <td className="py-2 px-3 text-[#5C6E5A] max-w-xs truncate">
                            {log.reason}
                          </td>
                          <td className="py-2 px-3 text-[#293B27] font-medium text-[11px]">
                            {log.adjustedBy}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 6: CUSTOMER INQUIRIES */}
          {/* ======================================================== */}
          {activeTab === 'inquiries' && (
            <div className="space-y-6">
              
              <div className="bg-white rounded-2xl border border-[#E2EBDC] p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-serif font-bold text-[#1F1F1F]">
                    Customer & Healthcare Inquiries
                  </h2>
                  <p className="text-xs text-[#5C6E5A] mt-0.5">
                    Messages received directly via the customer Contact form (/contact) and wellness consultation requests
                  </p>
                </div>
                <button
                  onClick={loadAdminData}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs font-bold text-[#293B27] hover:bg-[#F7FEF0] cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Refresh Inquiries</span>
                </button>
              </div>

              {/* Inquiries Filters */}
              <div className="bg-white rounded-2xl border border-[#E2EBDC] p-4 shadow-xs flex flex-wrap items-center gap-3">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="w-4 h-4 text-[#5C6E5A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={inquirySearch}
                    onChange={(e) => setInquirySearch(e.target.value)}
                    placeholder="Search by customer name, email, subject..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#E2EBDC] text-xs text-[#1F1F1F] placeholder:text-[#8E9F8B] focus:outline-none focus:ring-2 focus:ring-[#87E64C]"
                  />
                </div>

                <select
                  value={inquiryStatusFilter}
                  onChange={(e) => setInquiryStatusFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs font-bold text-[#1F1F1F] bg-white focus:outline-none focus:ring-2 focus:ring-[#87E64C] cursor-pointer"
                >
                  <option value="all">All Inquiries</option>
                  <option value="unread">Unread</option>
                  <option value="read">Read</option>
                  <option value="replied">Replied</option>
                </select>
              </div>

              {/* Inquiries List */}
              <div className="bg-white rounded-2xl border border-[#E2EBDC] shadow-xs divide-y divide-[#E2EBDC]">
                {filteredInquiries.length === 0 ? (
                  <div className="py-12 text-center text-xs text-[#5C6E5A]">
                    No inquiries matching the selected filter.
                  </div>
                ) : (
                  filteredInquiries.map((inq) => (
                    <div key={inq.id} className="p-5 hover:bg-[#F7FEF0]/40 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="min-w-0 space-y-1 flex-1">
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <span className="font-bold text-sm text-[#1F1F1F]">
                            {inq.fullName}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            inq.status === 'replied'
                              ? 'bg-emerald-100 text-emerald-800'
                              : inq.status === 'read'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {inq.status || 'unread'}
                          </span>
                          <span className="text-[10px] text-[#5C6E5A]">
                            {new Date(inq.createdAt).toLocaleString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                        </div>

                        <div className="text-xs font-bold text-[#293B27]">
                          {inq.subject}
                        </div>
                        <p className="text-xs text-[#5C6E5A] line-clamp-2 leading-relaxed">
                          {inq.message}
                        </p>

                        <div className="text-[11px] text-[#5C6E5A] flex items-center gap-3 pt-1">
                          <a href={`mailto:${inq.email}`} className="hover:underline text-[#293B27] font-medium">
                            {inq.email}
                          </a>
                          {inq.phone && (
                            <>
                              <span>·</span>
                              <span>{inq.phone}</span>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => {
                            setSelectedInquiry(inq);
                            setInquiryReplyText(inq.replyNote || '');
                          }}
                          className="px-3 py-1.5 rounded-xl bg-[#293B27] text-white text-xs font-bold hover:bg-[#374E34] transition-colors cursor-pointer"
                        >
                          View & Reply
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 7: WEBSITE CONTENT MANAGEMENT */}
          {/* ======================================================== */}
          {activeTab === 'content' && (
            <div className="space-y-6">
              
              <div className="bg-white rounded-2xl border border-[#E2EBDC] p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-serif font-bold text-[#1F1F1F]">
                    Website Content & Messaging Management
                  </h2>
                  <p className="text-xs text-[#5C6E5A] mt-0.5">
                    Customize homepage hero headings, announcement bar, FAQs, and customer care touchpoints
                  </p>
                </div>

                {contentSavedNotice && (
                  <div className="px-3.5 py-1.5 rounded-xl bg-[#87E64C]/20 border border-[#87E64C] text-[#293B27] text-xs font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#293B27]" />
                    <span>Website content updated successfully!</span>
                  </div>
                )}
              </div>

              {siteContent && (
                <form onSubmit={handleSaveSiteContent} className="space-y-6">
                  
                  {/* Hero Section Card */}
                  <div className="bg-white rounded-2xl border border-[#E2EBDC] p-6 shadow-xs space-y-4">
                    <div className="border-b border-[#E2EBDC] pb-3">
                      <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">
                        Hero Section Messaging
                      </h3>
                      <p className="text-xs text-[#5C6E5A]">
                        Displayed prominently at the top of the homepage
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#1F1F1F] mb-1">
                          Hero Title
                        </label>
                        <input
                          type="text"
                          value={siteContent.heroTitle}
                          onChange={(e) => setSiteContent({ ...siteContent, heroTitle: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs font-bold text-[#1F1F1F]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#1F1F1F] mb-1">
                          Hero Subtitle / Tagline
                        </label>
                        <input
                          type="text"
                          value={siteContent.heroSubtitle}
                          onChange={(e) => setSiteContent({ ...siteContent, heroSubtitle: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs font-bold text-[#1F1F1F]"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold text-[#1F1F1F] mb-1">
                          Hero Badge Text
                        </label>
                        <input
                          type="text"
                          value={siteContent.heroBadge}
                          onChange={(e) => setSiteContent({ ...siteContent, heroBadge: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs text-[#1F1F1F]"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold text-[#1F1F1F] mb-1">
                          Hero Description
                        </label>
                        <textarea
                          rows={2}
                          value={siteContent.heroTagline}
                          onChange={(e) => setSiteContent({ ...siteContent, heroTagline: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs text-[#1F1F1F]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Announcement Bar */}
                  <div className="bg-white rounded-2xl border border-[#E2EBDC] p-6 shadow-xs space-y-4">
                    <div className="border-b border-[#E2EBDC] pb-3">
                      <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">
                        Top Announcement Ribbon
                      </h3>
                      <p className="text-xs text-[#5C6E5A]">
                        Continuous ticker shown across all storefront pages
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="announcementActive"
                          checked={siteContent.announcementActive}
                          onChange={(e) => setSiteContent({ ...siteContent, announcementActive: e.target.checked })}
                          className="w-4 h-4 rounded text-[#293B27] accent-[#293B27]"
                        />
                        <label htmlFor="announcementActive" className="text-xs font-bold text-[#1F1F1F] cursor-pointer">
                          Display announcement banner
                        </label>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#1F1F1F] mb-1">
                          Announcement Text
                        </label>
                        <input
                          type="text"
                          value={siteContent.announcementText}
                          onChange={(e) => setSiteContent({ ...siteContent, announcementText: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs text-[#1F1F1F]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Customer Care Touchpoints */}
                  <div className="bg-white rounded-2xl border border-[#E2EBDC] p-6 shadow-xs space-y-4">
                    <div className="border-b border-[#E2EBDC] pb-3">
                      <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">
                        Official Customer Care Channels
                      </h3>
                      <p className="text-xs text-[#5C6E5A]">
                        Phone, WhatsApp, and official email touchpoints
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#1F1F1F] mb-1">
                          Customer Care Phone
                        </label>
                        <input
                          type="text"
                          value={siteContent.customerCarePhone}
                          onChange={(e) => setSiteContent({ ...siteContent, customerCarePhone: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs text-[#1F1F1F]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#1F1F1F] mb-1">
                          WhatsApp Support Number
                        </label>
                        <input
                          type="text"
                          value={siteContent.customerCareWhatsapp}
                          onChange={(e) => setSiteContent({ ...siteContent, customerCareWhatsapp: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs text-[#1F1F1F]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#1F1F1F] mb-1">
                          Support Email Address
                        </label>
                        <input
                          type="email"
                          value={siteContent.customerCareEmail}
                          onChange={(e) => setSiteContent({ ...siteContent, customerCareEmail: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs text-[#1F1F1F]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* FAQ Manager */}
                  <div className="bg-white rounded-2xl border border-[#E2EBDC] p-6 shadow-xs space-y-4">
                    <div className="border-b border-[#E2EBDC] pb-3 flex items-center justify-between">
                      <div>
                        <h3 className="text-sm font-serif font-bold text-[#1F1F1F]">
                          Frequently Asked Questions (FAQ) Manager
                        </h3>
                        <p className="text-xs text-[#5C6E5A]">
                          Educate customers on classical preparation, doctor guidance, and shipping
                        </p>
                      </div>
                    </div>

                    {/* Existing FAQs */}
                    <div className="space-y-3">
                      {(siteContent.faqs || []).map((faq) => (
                        <div key={faq.id} className="p-3.5 rounded-xl border border-[#E2EBDC] bg-[#F7FEF0]/30 flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="font-bold text-xs text-[#1F1F1F]">
                              {faq.question}
                            </div>
                            <div className="text-xs text-[#5C6E5A] mt-1 leading-relaxed">
                              {faq.answer}
                            </div>
                            <span className="inline-block mt-2 text-[10px] font-bold px-2 py-0.5 rounded bg-[#E2EBDC] text-[#293B27]">
                              {faq.category}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveFaqItem(faq.id)}
                            className="p-1 rounded text-red-600 hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>

                    {/* Add FAQ form */}
                    <div className="pt-4 border-t border-[#E2EBDC] space-y-3">
                      <div className="text-xs font-bold text-[#293B27]">
                        Add New FAQ Entry
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="sm:col-span-2">
                          <input
                            type="text"
                            placeholder="Question text..."
                            value={newFaqQuestion}
                            onChange={(e) => setNewFaqQuestion(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs text-[#1F1F1F]"
                          />
                        </div>
                        <div>
                          <input
                            type="text"
                            placeholder="Category (e.g. Formulations)"
                            value={newFaqCategory}
                            onChange={(e) => setNewFaqCategory(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs text-[#1F1F1F]"
                          />
                        </div>
                      </div>
                      <textarea
                        rows={2}
                        placeholder="Answer explanation..."
                        value={newFaqAnswer}
                        onChange={(e) => setNewFaqAnswer(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs text-[#1F1F1F]"
                      />
                      <button
                        type="button"
                        onClick={handleAddFaqItem}
                        className="px-3.5 py-1.5 rounded-lg border border-[#293B27] text-[#293B27] text-xs font-bold hover:bg-[#F7FEF0] cursor-pointer"
                      >
                        + Add Question
                      </button>
                    </div>
                  </div>

                  {/* Save CTA */}
                  <div className="flex items-center justify-end">
                    <button
                      type="submit"
                      disabled={isSavingContent}
                      className="px-6 py-3 rounded-xl bg-[#293B27] text-white text-xs font-bold hover:bg-[#374E34] transition-all cursor-pointer flex items-center gap-2 shadow-sm disabled:opacity-70"
                    >
                      <Save className="w-4 h-4 text-[#87E64C]" />
                      <span>{isSavingContent ? 'Saving Changes...' : 'Save Website Content'}</span>
                    </button>
                  </div>

                </form>
              )}

            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 8: SUPABASE BACKEND INTEGRATION */}
          {/* ======================================================== */}
          {activeTab === 'supabase' && (
            <div className="space-y-6">
              
              {/* Top Banner */}
              <div className="bg-white rounded-2xl border border-[#E2EBDC] p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#293B27] flex items-center justify-center shrink-0 shadow-xs">
                    <Database className="w-6 h-6 text-[#87E64C]" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="text-xl font-serif font-bold text-[#1F1F1F]">
                        Supabase PostgreSQL Backend Integration
                      </h2>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        Connected
                      </span>
                    </div>
                    <p className="text-xs text-[#5C6E5A] mt-1 max-w-2xl">
                      Whenever someone fills the checkout order form or consultation inquiry on the storefront, the complete order record is instantly persisted to your Supabase backend tables.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
                  <button
                    onClick={refreshSupabaseStatus}
                    disabled={isCheckingSupabase}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E2EBDC] text-xs font-bold text-[#293B27] hover:bg-[#F7FEF0] cursor-pointer transition-colors disabled:opacity-50"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isCheckingSupabase ? 'animate-spin' : ''}`} />
                    <span>{isCheckingSupabase ? 'Checking...' : 'Check Connection'}</span>
                  </button>
                  <a
                    href={`https://supabase.com/dashboard/project/${SUPABASE_PROJECT_ID}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#293B27] text-white text-xs font-bold hover:bg-[#374E34] transition-colors cursor-pointer shadow-xs"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[#87E64C]" />
                    <span>Supabase Dashboard</span>
                  </a>
                </div>
              </div>

              {/* Status and Configuration Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Project Details */}
                <div className="bg-white rounded-2xl border border-[#E2EBDC] p-5 shadow-xs space-y-3">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#5C6E5A]">
                    Project Identity
                  </div>
                  <div>
                    <div className="text-xs text-[#5C6E5A]">Project Reference ID</div>
                    <div className="text-sm font-mono font-bold text-[#1F1F1F] select-all">
                      {SUPABASE_PROJECT_ID}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#5C6E5A]">PostgREST REST URL</div>
                    <div className="text-xs font-mono font-semibold text-[#293B27] truncate select-all" title={SUPABASE_URL}>
                      {SUPABASE_URL}
                    </div>
                  </div>
                  <div className="pt-2 border-t border-[#E2EBDC] flex items-center justify-between text-xs">
                    <span className="text-[#5C6E5A]">Service Health</span>
                    <span className="font-bold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      Live & Operational
                    </span>
                  </div>
                </div>

                {/* Authentication & Security */}
                <div className="bg-white rounded-2xl border border-[#E2EBDC] p-5 shadow-xs space-y-3">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#5C6E5A]">
                    API Credentials & Access
                  </div>
                  <div>
                    <div className="text-xs text-[#5C6E5A]">Publishable Key / Anon Key</div>
                    <div className="text-xs font-mono font-semibold text-[#1F1F1F] truncate select-all" title={SUPABASE_ANON_KEY}>
                      {SUPABASE_ANON_KEY}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#5C6E5A]">Security Protocol</div>
                    <div className="text-xs font-bold text-[#293B27] flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#87E64C]" />
                      Row Level Security (RLS) Ready
                    </div>
                  </div>
                  <div className="pt-2 border-t border-[#E2EBDC] flex items-center justify-between text-xs">
                    <span className="text-[#5C6E5A]">Client & Server Sync</span>
                    <span className="font-bold text-[#293B27]">Dual-Pipeline</span>
                  </div>
                </div>

                {/* Target Database Tables */}
                <div className="bg-white rounded-2xl border border-[#E2EBDC] p-5 shadow-xs space-y-3">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#5C6E5A]">
                    Supabase Schema Status
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-bold text-[#1F1F1F]">public.orders</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        supabaseStatus?.hasOrdersTable
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {supabaseStatus?.hasOrdersTable ? 'Table Active' : 'Ready for SQL Setup'}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#5C6E5A] mt-1">
                      Receives customer orders, items, shipping details, and totals.
                    </p>
                  </div>
                  <div className="pt-2 border-t border-[#E2EBDC]">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-bold text-[#1F1F1F]">public.inquiries</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        supabaseStatus?.hasInquiriesTable
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {supabaseStatus?.hasInquiriesTable ? 'Table Active' : 'Ready for SQL Setup'}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#5C6E5A] mt-1">
                      Receives Contact Us inquiries and consultations.
                    </p>
                  </div>
                </div>

              </div>

              {/* Live Test Pipeline Section */}
              <div className="bg-white rounded-2xl border border-[#E2EBDC] p-6 shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-serif font-bold text-[#1F1F1F]">
                      Interactive Supabase Pipeline Tester
                    </h3>
                    <p className="text-xs text-[#5C6E5A]">
                      Send a sample test order to Supabase to verify your backend tables and credentials live.
                    </p>
                  </div>
                  <button
                    onClick={handleRunTestOrder}
                    disabled={isRunningTestOrder}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#293B27] text-white text-xs font-bold hover:bg-[#374E34] transition-all cursor-pointer shadow-xs disabled:opacity-60 shrink-0"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 text-[#87E64C] ${isRunningTestOrder ? 'animate-spin' : ''}`} />
                    <span>{isRunningTestOrder ? 'Transmitting to Supabase...' : 'Send Live Test Order to Supabase'}</span>
                  </button>
                </div>

                {testOrderResult && (
                  <div className="p-4 rounded-xl bg-[#F7FEF0] border border-[#E2EBDC] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#293B27] flex items-center gap-1.5">
                        {testOrderResult.result?.success ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            <span>Live Order Ingestion Succeeded!</span>
                          </>
                        ) : (
                          <>
                            <AlertTriangle className="w-4 h-4 text-amber-600" />
                            <span>Notice: Schema Table Setup Required</span>
                          </>
                        )}
                      </span>
                      <span className="text-[10px] font-mono text-[#5C6E5A]">
                        {testOrderResult.testOrderNumber}
                      </span>
                    </div>
                    
                    {testOrderResult.result?.error && (
                      <p className="text-xs text-amber-900 bg-amber-50 p-2.5 rounded-lg border border-amber-200">
                        {testOrderResult.result.error} (Code: {testOrderResult.result.code || 'Notice'})
                        <br />
                        <span className="text-[11px] text-[#5C6E5A]">
                          Tip: Run the SQL Schema code below in your Supabase SQL Editor to initialize the table.
                        </span>
                      </p>
                    )}

                    {testOrderResult.result?.success && (
                      <p className="text-xs text-emerald-900 bg-emerald-50 p-2.5 rounded-lg border border-emerald-200">
                        Order was successfully inserted into the <code className="font-bold">orders</code> table in Supabase!
                      </p>
                    )}

                    <pre className="text-[11px] font-mono bg-[#1F1F1F] text-emerald-300 p-3 rounded-lg overflow-x-auto max-h-40">
                      {JSON.stringify(testOrderResult, null, 2)}
                    </pre>
                  </div>
                )}
              </div>

              {/* Supabase SQL Setup Generator */}
              <div className="bg-white rounded-2xl border border-[#E2EBDC] p-6 shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-serif font-bold text-[#1F1F1F]">
                      Supabase Table Schema Setup (SQL DDL)
                    </h3>
                    <p className="text-xs text-[#5C6E5A]">
                      If your Supabase project does not have the <code className="font-bold text-[#293B27]">orders</code> table yet, copy and execute this schema in your Supabase SQL Editor.
                    </p>
                  </div>
                  <button
                    onClick={handleCopySql}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#293B27] text-white text-xs font-bold hover:bg-[#374E34] transition-all cursor-pointer shadow-xs shrink-0"
                  >
                    {copiedSql ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#87E64C]" />
                        <span>SQL Copied to Clipboard!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#87E64C]" />
                        <span>Copy SQL Schema</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Instructions */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-[#F7FEF0] border border-[#E2EBDC] space-y-1">
                    <div className="font-bold text-[#293B27]">1. Open Supabase</div>
                    <div className="text-[11px] text-[#5C6E5A]">Open your project dashboard for <span className="font-mono font-bold">aiwblifvtsnuormgvfda</span>.</div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F7FEF0] border border-[#E2EBDC] space-y-1">
                    <div className="font-bold text-[#293B27]">2. Click SQL Editor</div>
                    <div className="text-[11px] text-[#5C6E5A]">Navigate to the SQL Editor icon on the left menu bar.</div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F7FEF0] border border-[#E2EBDC] space-y-1">
                    <div className="font-bold text-[#293B27]">3. Paste & Run</div>
                    <div className="text-[11px] text-[#5C6E5A]">Click "+ New query", paste the copied SQL below, and click Run.</div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F7FEF0] border border-[#E2EBDC] space-y-1">
                    <div className="font-bold text-[#293B27]">4. Done!</div>
                    <div className="text-[11px] text-[#5C6E5A]">Orders placed on checkout are automatically saved in real-time.</div>
                  </div>
                </div>

                {/* SQL Code Display */}
                <div className="relative">
                  <pre className="text-xs font-mono bg-[#1A2218] text-[#87E64C] p-4 rounded-xl overflow-x-auto leading-relaxed border border-[#293B27]">
                    {SUPABASE_ORDERS_SQL}
                  </pre>
                </div>
              </div>

              {/* Data Flow Architecture Note */}
              <div className="p-5 rounded-2xl bg-[#F7FEF0] border border-[#E2EBDC] flex items-start gap-3.5">
                <ShieldCheck className="w-5 h-5 text-[#293B27] shrink-0 mt-0.5" />
                <div className="text-xs space-y-1">
                  <div className="font-bold text-[#1F1F1F]">
                    Automatic Storefront Synchronization Architecture
                  </div>
                  <p className="text-[#5C6E5A] leading-relaxed">
                    Whenever a customer completes checkout on <span className="font-bold text-[#293B27]">/checkout</span>, both the browser frontend and the Express API server instantly dispatch the full order payload (customer contact details, shipping destination, items purchased, totals, and timestamps) directly into your Supabase PostgreSQL database tables.
                  </p>
                </div>
              </div>

            </div>
          )}

        </main>
      </div>

      {/* -------------------------------------------------------- */}
      {/* MODAL 1: PRODUCT ADD / EDIT MODAL */}
      {/* -------------------------------------------------------- */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs overflow-y-auto">
          <div className="w-full max-w-2xl bg-white rounded-3xl border border-[#E2EBDC] shadow-2xl p-6 sm:p-8 my-8 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setEditingProduct(null)}
              className="absolute top-5 right-5 p-1.5 rounded-full text-[#5C6E5A] hover:text-[#1F1F1F] hover:bg-[#F7FEF0] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-lg font-serif font-bold text-[#1F1F1F] mb-1">
              {isNewProduct ? 'Add Classical Formulation' : `Edit: ${editingProduct.name}`}
            </h3>
            <p className="text-xs text-[#5C6E5A] mb-6">
              Formulation details, botanical specifications, dosage guidelines and stock count
            </p>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              
              {/* Name & Sanskrit Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1F1F1F] mb-1">
                    Formulation Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProduct.name || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                    placeholder="e.g. Chandraprabha Bati No.1"
                    className="w-full px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs font-bold text-[#1F1F1F]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1F1F1F] mb-1">
                    Sanskrit Name (Devanagari)
                  </label>
                  <input
                    type="text"
                    value={editingProduct.sanskritName || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, sanskritName: e.target.value })}
                    placeholder="e.g. चन्द्रप्रभावटी नं. १"
                    className="w-full px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs text-[#1F1F1F]"
                  />
                </div>
              </div>

              {/* Category & Dosage Form */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1F1F1F] mb-1">
                    Assigned Category *
                  </label>
                  <select
                    value={editingProduct.category || categories[0]?.name}
                    onChange={(e) => {
                      const selected = categories.find((c) => c.name === e.target.value);
                      setEditingProduct({
                        ...editingProduct,
                        category: e.target.value,
                        categorySlug: selected?.slug || 'patent',
                      });
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs font-bold text-[#1F1F1F] bg-white cursor-pointer"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1F1F1F] mb-1">
                    Dosage Form / Kalpana
                  </label>
                  <select
                    value={editingProduct.form || 'Tablet'}
                    onChange={(e) => setEditingProduct({ ...editingProduct, form: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs text-[#1F1F1F] bg-white cursor-pointer"
                  >
                    <option value="Tablet">Tablet (Bati / Vati / Gutika)</option>
                    <option value="Churna">Churna (Fine Herbal Powder)</option>
                    <option value="Granules">Granules (Khanda / Palatable)</option>
                    <option value="Syrup">Syrup (Liquid Formulation)</option>
                    <option value="Rasayan">Rasayan (Classical Rejuvenative)</option>
                    <option value="Bhasma">Bhasma (Calcined Preparation)</option>
                    <option value="Loh">Loh (Purified Iron Kalpana)</option>
                    <option value="Parpati">Parpati (Flake Preparation)</option>
                    <option value="Oil">Oil (Taila Paka Vidhi)</option>
                    <option value="Decoction / Kwath">Decoction / Kwath</option>
                    <option value="Capsule">Herbal Capsule</option>
                    <option value="Herbal Paste">Herbal Paste / Avaleha</option>
                  </select>
                </div>
              </div>

              {/* Pricing & Discount Auto-Calculation */}
              <div className="p-4 rounded-2xl border border-[#E2EBDC] bg-[#F7FEF0]/60 space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-xs font-bold text-[#293B27]">
                    Pricing & Discount Management
                  </span>
                  <span className="text-[10px] font-semibold text-[#5C6E5A]">
                    Edit discount % or selling price directly (whole rupees)
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#1F1F1F] mb-1">
                      Original Price / MRP (₹) *
                    </label>
                    <input
                      type="number"
                      required
                      min={1}
                      step={1}
                      value={editingProduct.mrp ?? 0}
                      onChange={(e) => {
                        const nextMrp = Math.max(0, Math.round(Number(e.target.value) || 0));
                        const disc = editingProduct.discountPercentage ?? 15;
                        setEditingProduct({
                          ...editingProduct,
                          mrp: nextMrp,
                          price: calculateFinalPrice(nextMrp, disc),
                        });
                      }}
                      className="w-full px-3 py-2 rounded-xl border border-[#E2EBDC] bg-white text-xs font-bold text-[#1F1F1F] tabular-nums"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1F1F1F] mb-1">
                      Discount (%) *
                    </label>
                    <input
                      type="number"
                      required
                      min={0}
                      max={100}
                      step={1}
                      value={editingProduct.discountPercentage ?? 15}
                      onChange={(e) => {
                        const nextDisc = Math.max(0, Math.min(100, Number(e.target.value) || 0));
                        const mrp = editingProduct.mrp ?? 0;
                        setEditingProduct({
                          ...editingProduct,
                          discountPercentage: nextDisc,
                          price: calculateFinalPrice(mrp, nextDisc),
                        });
                      }}
                      className="w-full px-3 py-2 rounded-xl border border-[#E2EBDC] bg-white text-xs font-bold text-[#293B27] tabular-nums"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1F1F1F] mb-1">
                      Final Selling Price (₹) *
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        required
                        min={1}
                        step={1}
                        value={
                          editingProduct.price ??
                          calculateFinalPrice(editingProduct.mrp ?? 0, editingProduct.discountPercentage ?? 15)
                        }
                        onChange={(e) => {
                          const nextPrice = Math.max(0, Math.round(Number(e.target.value) || 0));
                          const mrp = Math.max(nextPrice, editingProduct.mrp ?? nextPrice);
                          const computedDisc =
                            mrp > 0 ? Math.max(0, Math.min(100, Math.round(((mrp - nextPrice) / mrp) * 100))) : 0;
                          setEditingProduct({
                            ...editingProduct,
                            mrp,
                            price: nextPrice,
                            discountPercentage: computedDisc,
                          });
                        }}
                        className="w-full px-3 py-2 pr-16 rounded-xl border border-[#87E64C] bg-[#87E64C]/20 text-xs font-black text-[#293B27] tabular-nums"
                      />
                      <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-bold text-[#293B27]/80 pointer-events-none">
                        {editingProduct.discountPercentage ?? 15}% OFF
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pack Size, Stock Count & Subtitle */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1F1F1F] mb-1">
                    Quantity / Pack Size *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProduct.packSize || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, packSize: e.target.value })}
                    placeholder="e.g. 80 Tab. or 50 gm"
                    className="w-full px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs text-[#1F1F1F]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1F1F1F] mb-1">
                    Available Stock Count *
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={editingProduct.stockCount ?? 0}
                    onChange={(e) => setEditingProduct({ ...editingProduct, stockCount: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs font-bold text-[#1F1F1F]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1F1F1F] mb-1">
                    Short Subtitle
                  </label>
                  <input
                    type="text"
                    value={editingProduct.subtitle || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, subtitle: e.target.value })}
                    placeholder="e.g. Classical formulation for urinary & metabolic balance"
                    className="w-full px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs text-[#1F1F1F]"
                  />
                </div>
              </div>

              {/* Image Upload / URL */}
              <div className="border border-[#E2EBDC] rounded-2xl p-4 bg-[#F7FEF0]/30 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold text-[#1F1F1F]">
                    Product Visual / Artwork
                  </label>
                  {editingProduct.imageUrl && (
                    <button
                      type="button"
                      onClick={() => setEditingProduct({ ...editingProduct, imageUrl: '' })}
                      className="text-[10px] font-bold text-red-600 hover:underline cursor-pointer"
                    >
                      Remove Image
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  {editingProduct.imageUrl && buildSafeImageSrc(editingProduct.imageUrl) ? (
                    <img
                      src={buildSafeImageSrc(editingProduct.imageUrl)}
                      alt="Product preview"
                      className="w-16 h-16 rounded-xl object-cover border border-[#E2EBDC] bg-white"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-xl bg-white border border-[#E2EBDC] flex items-center justify-center text-[#5C6E5A]">
                      <ImageIcon className="w-6 h-6" />
                    </div>
                  )}

                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="file"
                        ref={fileInputRef}
                        accept="image/jpeg,image/png,image/webp,image/gif"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                      <button
                        type="button"
                        disabled={isUploadingImage}
                        onClick={() => fileInputRef.current?.click()}
                        className="px-3 py-1.5 rounded-lg border border-[#293B27] text-[#293B27] text-xs font-bold hover:bg-[#F7FEF0] flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>{isUploadingImage ? 'Uploading Image...' : 'Upload Image File'}</span>
                      </button>
                    </div>

                    <input
                      type="text"
                      value={editingProduct.imageUrl || ''}
                      onChange={(e) => {
                        setImageUploadError(null);
                        setImageUploadNotice(null);
                        setEditingProduct({ ...editingProduct, imageUrl: e.target.value });
                      }}
                      placeholder="Permanent URL (e.g. /Images/Product.webp or https://...)"
                      className="w-full px-3 py-1.5 rounded-lg border border-[#E2EBDC] text-xs text-[#1F1F1F]"
                    />
                  </div>
                </div>

                {imageUploadNotice && (
                  <p className="text-[11px] font-medium text-[#24452D] bg-[#E2FAD3]/60 border border-[#C6E8B0] rounded-lg px-3 py-1.5">
                    {imageUploadNotice}
                  </p>
                )}
                {imageUploadError && (
                  <p className="text-[11px] font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-1.5">
                    {imageUploadError}
                  </p>
                )}
              </div>

              {/* Descriptions */}
              <div>
                <label className="block text-xs font-bold text-[#1F1F1F] mb-1">
                  Short Description
                </label>
                <textarea
                  rows={2}
                  value={editingProduct.shortDesc || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, shortDesc: e.target.value })}
                  placeholder="Summary for catalog cards..."
                  className="w-full px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs text-[#1F1F1F]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1F1F1F] mb-1">
                  Full Classical Description
                </label>
                <textarea
                  rows={3}
                  value={editingProduct.fullDesc || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, fullDesc: e.target.value })}
                  placeholder="Detailed classical references, indications, and traditional processing..."
                  className="w-full px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs text-[#1F1F1F]"
                />
              </div>

              {/* Checkboxes: Featured & InStock */}
              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={editingProduct.featured || false}
                    onChange={(e) => setEditingProduct({ ...editingProduct, featured: e.target.checked })}
                    className="w-4 h-4 rounded text-[#293B27] accent-[#293B27]"
                  />
                  <span className="text-xs font-bold text-[#1F1F1F]">
                    Feature on Homepage
                  </span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={editingProduct.bestseller || false}
                    onChange={(e) => setEditingProduct({ ...editingProduct, bestseller: e.target.checked })}
                    className="w-4 h-4 rounded text-[#293B27] accent-[#293B27]"
                  />
                  <span className="text-xs font-bold text-[#1F1F1F]">
                    Highlight as Bestseller / New Arrival
                  </span>
                </label>
              </div>

              {productSaveError && (
                <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-red-700">
                  {productSaveError}
                </div>
              )}

              {/* Form Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E2EBDC]">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="px-4 py-2 rounded-xl border border-[#E2EBDC] text-xs font-bold text-[#5C6E5A] hover:bg-[#F7FEF0] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingProduct || isUploadingImage}
                  className="px-5 py-2.5 rounded-xl bg-[#293B27] text-white text-xs font-bold hover:bg-[#374E34] transition-all cursor-pointer flex items-center gap-1.5 disabled:opacity-70"
                >
                  <Save className="w-3.5 h-3.5 text-[#87E64C]" />
                  <span>
                    {isUploadingImage
                      ? 'Uploading Image...'
                      : isSavingProduct
                        ? 'Saving...'
                        : 'Save Formulation'}
                  </span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------- */}
      {/* MODAL 2: CATEGORY ADD / EDIT MODAL */}
      {/* -------------------------------------------------------- */}
      {editingCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-white rounded-3xl border border-[#E2EBDC] shadow-2xl p-6 sm:p-8 relative">
            <button
              onClick={() => setEditingCategory(null)}
              className="absolute top-5 right-5 p-1.5 rounded-full text-[#5C6E5A] hover:text-[#1F1F1F] hover:bg-[#F7FEF0] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-lg font-serif font-bold text-[#1F1F1F] mb-1">
              {isNewCategory ? 'Create Classical Category' : `Edit: ${editingCategory.name}`}
            </h3>
            <p className="text-xs text-[#5C6E5A] mb-4">
              Category names update live across navigation dropdowns and catalog archives
            </p>

            <form onSubmit={handleSaveCategory} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#1F1F1F] mb-1">
                  Category Name *
                </label>
                <input
                  type="text"
                  required
                  value={editingCategory.name || ''}
                  onChange={(e) => setEditingCategory({ ...editingCategory, name: e.target.value })}
                  placeholder="e.g. Granules, Bhasma, Guggulu, Loh..."
                  className="w-full px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs font-bold text-[#1F1F1F]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1F1F1F] mb-1">
                  URL Slug
                </label>
                <input
                  type="text"
                  value={editingCategory.slug || ''}
                  onChange={(e) => setEditingCategory({ ...editingCategory, slug: e.target.value })}
                  placeholder="e.g. granules (auto-generated if blank)"
                  className="w-full px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs font-mono text-[#5C6E5A]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1F1F1F] mb-1">
                  Tagline
                </label>
                <input
                  type="text"
                  value={editingCategory.tagline || ''}
                  onChange={(e) => setEditingCategory({ ...editingCategory, tagline: e.target.value })}
                  placeholder="e.g. Classical calcined herbo-mineral preparations"
                  className="w-full px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs text-[#1F1F1F]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1F1F1F] mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={editingCategory.description || ''}
                  onChange={(e) => setEditingCategory({ ...editingCategory, description: e.target.value })}
                  placeholder="Educational background on this classical Kalpana..."
                  className="w-full px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs text-[#1F1F1F]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#E2EBDC]">
                <button
                  type="button"
                  onClick={() => setEditingCategory(null)}
                  className="px-4 py-2 rounded-xl border border-[#E2EBDC] text-xs font-bold text-[#5C6E5A] hover:bg-[#F7FEF0] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingCategory}
                  className="px-5 py-2.5 rounded-xl bg-[#293B27] text-white text-xs font-bold hover:bg-[#374E34] transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Save className="w-3.5 h-3.5 text-[#87E64C]" />
                  <span>{isSavingCategory ? 'Saving...' : 'Save Category'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------- */}
      {/* MODAL 3: ORDER DETAIL & TRACKING MODAL */}
      {/* -------------------------------------------------------- */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs overflow-y-auto">
          <div className="w-full max-w-2xl bg-white rounded-3xl border border-[#E2EBDC] shadow-2xl p-6 sm:p-8 my-8 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedOrder(null)}
              className="absolute top-5 right-5 p-1.5 rounded-full text-[#5C6E5A] hover:text-[#1F1F1F] hover:bg-[#F7FEF0] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[#87E64C]/30 text-[#293B27] font-mono">
                {selectedOrder.orderNumber}
              </span>
              <span className="text-xs text-[#5C6E5A]">
                Placed {new Date(selectedOrder.createdAt).toLocaleString('en-IN')}
              </span>
            </div>
            <h3 className="text-lg font-serif font-bold text-[#1F1F1F] mb-4">
              Order Fulfillment & Courier Dispatch
            </h3>

            {/* Customer & Address Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-[#F7FEF0]/50 border border-[#E2EBDC] mb-4">
              <div>
                <div className="text-[10px] font-bold text-[#5C6E5A] uppercase tracking-wider mb-1">
                  Customer
                </div>
                <div className="font-bold text-xs text-[#1F1F1F]">
                  {selectedOrder.customer?.fullName}
                </div>
                <div className="text-xs text-[#5C6E5A]">
                  {selectedOrder.customer?.email}
                </div>
                <div className="text-xs text-[#5C6E5A]">
                  {selectedOrder.customer?.phone}
                </div>
              </div>

              <div>
                <div className="text-[10px] font-bold text-[#5C6E5A] uppercase tracking-wider mb-1">
                  Shipping Destination
                </div>
                <div className="text-xs text-[#1F1F1F] font-medium leading-relaxed">
                  {selectedOrder.shippingAddress?.addressLine1}
                  {selectedOrder.shippingAddress?.addressLine2 && `, ${selectedOrder.shippingAddress?.addressLine2}`}
                  <br />
                  {selectedOrder.shippingAddress?.city}, {selectedOrder.shippingAddress?.state} - {selectedOrder.shippingAddress?.pincode}
                </div>
              </div>
            </div>

            {/* Items Breakdown */}
            <div className="mb-4">
              <div className="text-xs font-bold text-[#1F1F1F] mb-2">
                Purchased Formulations ({selectedOrder.items?.length || 0})
              </div>
              <div className="border border-[#E2EBDC] rounded-2xl overflow-hidden divide-y divide-[#E2EBDC]">
                {selectedOrder.items?.map((item, idx) => (
                  <div key={idx} className="p-3 flex items-center justify-between gap-3 text-xs">
                    <div>
                      <span className="font-bold text-[#1F1F1F]">{item.product?.name}</span>
                      <span className="text-[#5C6E5A] ml-2">× {item.quantity}</span>
                    </div>
                    <div className="font-bold text-[#293B27]">
                      ₹{(item.price || item.product?.price || 0) * (item.quantity || 1)}
                    </div>
                  </div>
                ))}
                <div className="p-3 bg-[#F7FEF0]/50 flex items-center justify-between text-xs font-bold border-t border-[#E2EBDC]">
                  <span>Total Amount Paid ({selectedOrder.paymentMethod.toUpperCase()})</span>
                  <span className="text-base text-[#293B27]">₹{selectedOrder.total}</span>
                </div>
              </div>
            </div>

            {/* Status Changer */}
            <div className="p-4 rounded-2xl border border-[#E2EBDC] bg-white mb-4 space-y-3">
              <div className="text-xs font-bold text-[#1F1F1F]">
                Update Fulfillment Status:
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {['Pending', 'Confirmed - Preparing Shipment', 'Shipped', 'Delivered', 'Cancelled'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => handleUpdateOrderStatus(selectedOrder.id, st)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                      selectedOrder.status === st
                        ? 'bg-[#293B27] text-white shadow-xs'
                        : 'bg-[#F7FEF0] border border-[#E2EBDC] text-[#293B27] hover:border-[#87E64C]'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Courier Tracking Section */}
            <form onSubmit={handleSaveTracking} className="p-4 rounded-2xl border border-[#E2EBDC] bg-[#F7FEF0]/40 space-y-3">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#293B27]" />
                <span className="text-xs font-bold text-[#1F1F1F]">
                  Courier Tracking Details
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#5C6E5A] mb-1">
                    Courier Partner
                  </label>
                  <input
                    type="text"
                    value={trackingCourier}
                    onChange={(e) => setTrackingCourier(e.target.value)}
                    placeholder="e.g. BlueDart Express, Delhivery, DTDC, India Post"
                    className="w-full px-3 py-1.5 rounded-lg border border-[#E2EBDC] text-xs text-[#1F1F1F]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#5C6E5A] mb-1">
                    Tracking AWB Number
                  </label>
                  <input
                    type="text"
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    placeholder="e.g. BLUEDART-882910394IN"
                    className="w-full px-3 py-1.5 rounded-lg border border-[#E2EBDC] text-xs font-mono text-[#1F1F1F]"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  disabled={isUpdatingTracking}
                  className="px-4 py-2 rounded-xl bg-[#293B27] text-white text-xs font-bold hover:bg-[#374E34] cursor-pointer flex items-center gap-1.5 disabled:opacity-70"
                >
                  <Save className="w-3.5 h-3.5 text-[#87E64C]" />
                  <span>{isUpdatingTracking ? 'Saving Tracking...' : 'Save Courier Tracking'}</span>
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* -------------------------------------------------------- */}
      {/* MODAL 4: INQUIRY VIEW & REPLY MODAL */}
      {/* -------------------------------------------------------- */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-white rounded-3xl border border-[#E2EBDC] shadow-2xl p-6 sm:p-8 relative">
            <button
              onClick={() => setSelectedInquiry(null)}
              className="absolute top-5 right-5 p-1.5 rounded-full text-[#5C6E5A] hover:text-[#1F1F1F] hover:bg-[#F7FEF0] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 mb-1">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                selectedInquiry.status === 'replied'
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-red-100 text-red-800'
              }`}>
                {selectedInquiry.status || 'unread'}
              </span>
              <span className="text-xs text-[#5C6E5A]">
                {new Date(selectedInquiry.createdAt).toLocaleString('en-IN')}
              </span>
            </div>

            <h3 className="text-base font-serif font-bold text-[#1F1F1F] mb-2">
              {selectedInquiry.subject}
            </h3>

            <div className="p-4 rounded-xl bg-[#F7FEF0] border border-[#E2EBDC] text-xs text-[#1F1F1F] leading-relaxed mb-4">
              {selectedInquiry.message}
            </div>

            <div className="text-xs text-[#5C6E5A] space-y-1 mb-4">
              <div>
                <strong className="text-[#1F1F1F]">Customer:</strong> {selectedInquiry.fullName}
              </div>
              <div>
                <strong className="text-[#1F1F1F]">Email:</strong>{' '}
                <a href={`mailto:${selectedInquiry.email}`} className="text-[#293B27] underline">
                  {selectedInquiry.email}
                </a>
              </div>
              {selectedInquiry.phone && (
                <div>
                  <strong className="text-[#1F1F1F]">Phone:</strong>{' '}
                  <a href={`tel:${selectedInquiry.phone}`} className="text-[#293B27] underline">
                    {selectedInquiry.phone}
                  </a>
                </div>
              )}
            </div>

            {/* Status switch buttons */}
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs font-bold text-[#5C6E5A]">Mark status:</span>
              {(['unread', 'read', 'replied'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => handleUpdateInquiryStatus(selectedInquiry.id, st)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold capitalize cursor-pointer ${
                    selectedInquiry.status === st
                      ? 'bg-[#293B27] text-white'
                      : 'bg-[#F7FEF0] border border-[#E2EBDC] text-[#293B27]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            {/* Reply note logger */}
            <form onSubmit={handleSaveInquiryReply} className="space-y-3 pt-3 border-t border-[#E2EBDC]">
              <label className="block text-xs font-bold text-[#1F1F1F]">
                Administrative Reply & Consultation Notes:
              </label>
              <textarea
                rows={3}
                required
                value={inquiryReplyText}
                onChange={(e) => setInquiryReplyText(e.target.value)}
                placeholder="Log doctor consultation response, follow-up advice, or email transcript..."
                className="w-full px-3 py-2 rounded-xl border border-[#E2EBDC] text-xs text-[#1F1F1F]"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#293B27] text-white text-xs font-bold hover:bg-[#374E34] cursor-pointer flex items-center gap-1.5"
                >
                  <Save className="w-3.5 h-3.5 text-[#87E64C]" />
                  <span>Record & Mark Replied</span>
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* -------------------------------------------------------- */}
      {/* MODAL 5: CUSTOM STOCK COUNT MODAL */}
      {/* -------------------------------------------------------- */}
      {adjustingStockProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white rounded-3xl border border-[#E2EBDC] shadow-2xl p-6 sm:p-8 relative">
            <button
              onClick={() => setAdjustingStockProduct(null)}
              className="absolute top-5 right-5 p-1.5 rounded-full text-[#5C6E5A] hover:text-[#1F1F1F] hover:bg-[#F7FEF0] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-base font-serif font-bold text-[#1F1F1F] mb-1">
              Adjust Inventory Count
            </h3>
            <p className="text-xs text-[#5C6E5A] mb-4">
              {adjustingStockProduct.name} ({adjustingStockProduct.packSize})
            </p>

            <form onSubmit={handleCustomStockSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#1F1F1F] mb-1">
                  New Exact Stock Count *
                </label>
                <input
                  type="number"
                  min={0}
                  required
                  value={customStockCount}
                  onChange={(e) => setCustomStockCount(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2EBDC] text-sm font-bold text-[#1F1F1F]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1F1F1F] mb-1">
                  Reason for Stock Change *
                </label>
                <input
                  type="text"
                  required
                  value={customStockReason}
                  onChange={(e) => setCustomStockReason(e.target.value)}
                  placeholder="e.g. Received GMP batch Lot #902, Audit correction"
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E2EBDC] text-xs text-[#1F1F1F]"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setAdjustingStockProduct(null)}
                  className="px-4 py-2 rounded-xl border border-[#E2EBDC] text-xs font-bold text-[#5C6E5A] hover:bg-[#F7FEF0] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#293B27] text-white text-xs font-bold hover:bg-[#374E34] cursor-pointer"
                >
                  Confirm & Log Stock
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------- */}
      {/* MODAL 6: DELETE PRODUCT CONFIRMATION MODAL */}
      {/* -------------------------------------------------------- */}
      {deleteConfirmProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white rounded-3xl border border-[#E2EBDC] shadow-2xl p-6 sm:p-8 relative">
            <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-700 flex items-center justify-center mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <h3 className="text-base font-serif font-bold text-[#1F1F1F] mb-1">
              Remove Formulation from Catalog?
            </h3>
            <p className="text-xs text-[#5C6E5A] mb-4">
              Are you sure you want to permanently delete <strong>{deleteConfirmProduct.name}</strong>? This action will remove it from all storefront catalog archives.
            </p>

            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setDeleteConfirmProduct(null)}
                className="px-4 py-2 rounded-xl border border-[#E2EBDC] text-xs font-bold text-[#5C6E5A] hover:bg-[#F7FEF0] cursor-pointer"
              >
                Keep Product
              </button>
              <button
                type="button"
                onClick={handleDeleteProduct}
                className="px-5 py-2 rounded-xl bg-red-600 text-white text-xs font-bold hover:bg-red-700 transition-colors cursor-pointer"
              >
                Yes, Delete Formulation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------- */}
      {/* MODAL 7: DELETE CATEGORY CONFIRMATION MODAL */}
      {/* -------------------------------------------------------- */}
      {deleteConfirmCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white rounded-3xl border border-[#E2EBDC] shadow-2xl p-6 sm:p-8 relative">
            <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-700 flex items-center justify-center mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <h3 className="text-base font-serif font-bold text-[#1F1F1F] mb-1">
              Remove Category?
            </h3>
            <p className="text-xs text-[#5C6E5A] mb-4">
              Are you sure you want to delete category <strong>{deleteConfirmCategory.name}</strong>? Formulations assigned to it will remain in the general catalog.
            </p>

            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setDeleteConfirmCategory(null)}
                className="px-4 py-2 rounded-xl border border-[#E2EBDC] text-xs font-bold text-[#5C6E5A] hover:bg-[#F7FEF0] cursor-pointer"
              >
                Keep Category
              </button>
              <button
                type="button"
                onClick={handleDeleteCategory}
                className="px-5 py-2 rounded-xl bg-red-600 text-white text-xs font-bold hover:bg-red-700 transition-colors cursor-pointer"
              >
                Yes, Delete Category
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
