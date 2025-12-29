using Microsoft.AspNetCore.Mvc;

namespace WEB_PROJECT.Controllers
{
    public class StudyController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
