using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Split.Core.Entities
{
    public class ReciptImage
    {
        public int Id { get; set; }

        public string ImagePath { get; set; } = string.Empty;

        public int ExpenseId { get; set; }
        public Expenses? Expense { get; set; }
    }
}
