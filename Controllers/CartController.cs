[HttpPost]
public JsonResult BuyCart()
{
try
{
int productsCount = cart.GetCount();
decimal totalPrice = cart.GetTotal();

```
    return Json(new
    {
        success = true,
        count = productsCount,
        total = totalPrice
    });
}
catch
{
    return Json(new { success = false });
}
```

}
