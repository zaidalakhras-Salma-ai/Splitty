using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Split.DAL.Migrations
{
    /// <inheritdoc />
    public partial class linkReciptImageToExpense : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Images_Trips_TripId",
                table: "Images");

            migrationBuilder.RenameColumn(
                name: "TripId",
                table: "Images",
                newName: "ExpenseId");

            migrationBuilder.RenameIndex(
                name: "IX_Images_TripId",
                table: "Images",
                newName: "IX_Images_ExpenseId");

            migrationBuilder.AddForeignKey(
                name: "FK_Images_Expenses_ExpenseId",
                table: "Images",
                column: "ExpenseId",
                principalTable: "Expenses",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Images_Expenses_ExpenseId",
                table: "Images");

            migrationBuilder.RenameColumn(
                name: "ExpenseId",
                table: "Images",
                newName: "TripId");

            migrationBuilder.RenameIndex(
                name: "IX_Images_ExpenseId",
                table: "Images",
                newName: "IX_Images_TripId");

            migrationBuilder.AddForeignKey(
                name: "FK_Images_Trips_TripId",
                table: "Images",
                column: "TripId",
                principalTable: "Trips",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
